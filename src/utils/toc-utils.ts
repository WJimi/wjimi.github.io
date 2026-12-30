/**
 * TOCManager
 *
 * 基于 Fumadocs 目录实现的纯 TypeScript 版本：
 * - 根据目录项真实位置生成一条连续 SVG 路径
 * - 当前可见标题范围用 clip-path 在路径上平滑延伸
 * - 小圆点通过 offset-path / offset-distance 沿路径平滑移动
 */

import I18nKey from "@/i18n/i18nKey";
import { i18n } from "@/i18n/translation";
import {
	computeTocItems,
	renderTocItemHTML,
	type TocInput,
} from "@/utils/toc-shared";

export interface TOCConfig {
	contentId: string;
	maxLevel?: number;
	scrollOffset?: number;
}

type TocPathEntry = {
	top: number;
	bottom: number;
	rail: number;
	startLength: number;
	endLength: number;
};

type TocPathGeometry = {
	entries: TocPathEntry[];
};

type ActiveTrackRange = {
	start: number;
	end: number;
	isUp: boolean;
};

export class TOCManager {
	private tocItems: HTMLElement[] = [];
	private maxLevel: number;
	private scrollTimeout: number | null = null;
	private contentId: string;
	private scrollOffset: number;

	private activePath: SVGPathElement | null = null;
	private activeLayer: HTMLElement | null = null;
	private activeDot: HTMLElement | null = null;
	private pathGeometry: TocPathGeometry | null = null;

	private resizeObserver: ResizeObserver | null = null;
	private anchorObserver: IntersectionObserver | null = null;
	private geometryFrame: number | null = null;
	private disposed = false;
	private activeFlags: boolean[] = [];
	private fallbackFlags: boolean[] = [];
	private activeTimestamps: number[] = [];
	private lastAutoScrolledIndex = -1;
	private lastTrackRange: ActiveTrackRange | null = null;

	private readonly onResize = (): void => {
		this.scheduleGeometry();
	};

	private readonly scheduleGeometry = (): void => {
		if (this.disposed || this.geometryFrame !== null) return;
		this.geometryFrame = window.requestAnimationFrame(() => {
			this.geometryFrame = null;
			this.rebuildPath();
			this.updateActiveState();
		});
	};

	constructor(config: TOCConfig) {
		this.contentId = config.contentId;
		this.maxLevel = config.maxLevel || 3;
		this.scrollOffset = config.scrollOffset || 80;
	}

	private getContentContainer(): Element | null {
		return (
			document.querySelector("#post-container .custom-md") ||
			document.querySelector(".custom-md") ||
			document.querySelector(".prose") ||
			document.querySelector(".markdown-content")
		);
	}

	private getAllHeadings(): HTMLElement[] {
		const contentContainer = this.getContentContainer();
		if (!contentContainer) return [];
		return Array.from(
			contentContainer.querySelectorAll<HTMLElement>("h1, h2, h3, h4, h5, h6"),
		);
	}

	private getCleanTextContent(element: HTMLElement): string {
		const clone = element.cloneNode(true) as HTMLElement;
		for (const el of clone.querySelectorAll("script, style")) el.remove();
		return clone.textContent || "";
	}

	private getEmptyStateHTML(): string {
		return `<div class="toc-empty"><p>${i18n(I18nKey.tocEmpty)}</p></div>`;
	}

	private domHeadingsToInputs(headings: HTMLElement[]): TocInput[] {
		return headings.map((heading) => {
			const depth = Number.parseInt(heading.tagName.charAt(1), 10);
			let text = this.getCleanTextContent(heading)
				.replace(/#+\s*$/, "")
				.trim();

			if (!text) {
				const dataSubtitles = heading.getAttribute("data-subtitles");
				if (dataSubtitles) {
					try {
						const subtitles = JSON.parse(dataSubtitles);
						text = Array.isArray(subtitles) ? subtitles[0] : subtitles;
					} catch {
						// ignore invalid subtitle payload
					}
				}
			}

			return { depth, slug: heading.id, text };
		});
	}

	public generateTOCHTML(): string {
		const headings = this.getAllHeadings();
		if (headings.length === 0) return this.getEmptyStateHTML();

		const items = computeTocItems(this.domHeadingsToInputs(headings), {
			maxLevel: this.maxLevel,
		});
		if (items.length === 0) return this.getEmptyStateHTML();

		return items.map((item) => renderTocItemHTML(item)).join("");
	}

	public updateTOCContent(): void {
		const tocContent = document.getElementById(this.contentId);
		if (!tocContent) return;

		tocContent.innerHTML = this.generateTOCHTML();
		this.tocItems = Array.from(
			tocContent.querySelectorAll<HTMLElement>("a.toc-item"),
		);
		this.activePath = null;
		this.activeLayer = null;
		this.activeDot = null;
		this.pathGeometry = null;
		this.lastTrackRange = null;
		this.lastAutoScrolledIndex = -1;
	}

	private resetAnchorState(): void {
		this.anchorObserver?.disconnect();
		this.anchorObserver = null;
		this.activeFlags = this.tocItems.map(() => false);
		this.fallbackFlags = this.tocItems.map(() => false);
		this.activeTimestamps = this.tocItems.map(() => 0);
		this.lastTrackRange = null;
		this.lastAutoScrolledIndex = -1;
	}

	/**
	 * 参考站用 90% 可见阈值的 IntersectionObserver 维护标题状态，
	 * 不会在每个滚动帧重算并重新触发过渡。
	 */
	private setupAnchorObserver(): void {
		this.resetAnchorState();
		if (
			this.tocItems.length === 0 ||
			typeof IntersectionObserver === "undefined"
		) {
			return;
		}

		const observer = new IntersectionObserver(
			(entries) => {
				this.handleIntersection(entries);
			},
			{ threshold: 0.9 },
		);

		for (const item of this.tocItems) {
			const headingId = item.dataset.headingId;
			if (!headingId) continue;
			const heading = document.getElementById(headingId);
			if (heading) observer.observe(heading);
		}

		this.anchorObserver = observer;
	}

	private handleIntersection(entries: IntersectionObserverEntry[]): void {
		if (this.disposed || entries.length === 0) return;

		const callbackState = new Map<string, boolean>();
		for (const entry of entries) {
			if (entry.target.id) {
				callbackState.set(entry.target.id, entry.isIntersecting);
			}
		}

		const now = performance.now();
		const nextActive: boolean[] = [];
		const nextFallback: boolean[] = [];
		const nextTimestamps: number[] = [];
		let hasActive = false;
		let changed = false;

		for (let i = 0; i < this.tocItems.length; i++) {
			const headingId = this.tocItems[i].dataset.headingId || "";
			const previousActive = this.activeFlags[i] ?? false;
			const previousFallback = this.fallbackFlags[i] ?? false;
			const isActive = callbackState.has(headingId)
				? Boolean(callbackState.get(headingId))
				: previousActive && !previousFallback;
			let fallback = previousFallback;
			let timestamp = this.activeTimestamps[i] ?? 0;

			if (isActive !== previousActive) {
				changed = true;
				fallback = false;
				timestamp = now;
			}
			if (!isActive) fallback = false;

			nextActive.push(isActive);
			nextFallback.push(fallback);
			nextTimestamps.push(timestamp);
			if (isActive) hasActive = true;
		}

		// 没有标题处于激活态时，把离视口顶部最近的目录标题作为兜底项。
		if (!hasActive) {
			const rootTop = entries[0]?.rootBounds?.top;
			if (rootTop !== undefined) {
				let nearestIndex = -1;
				let nearestDistance = Number.POSITIVE_INFINITY;
				for (let i = 0; i < this.tocItems.length; i++) {
					const headingId = this.tocItems[i].dataset.headingId;
					if (!headingId) continue;
					const heading = document.getElementById(headingId);
					if (!heading) continue;
					const distance = Math.abs(
						rootTop - heading.getBoundingClientRect().top,
					);
					if (distance < nearestDistance) {
						nearestDistance = distance;
						nearestIndex = i;
					}
				}
				if (nearestIndex !== -1) {
					if (!nextActive[nearestIndex]) changed = true;
					nextActive[nearestIndex] = true;
					nextFallback[nearestIndex] = true;
					nextTimestamps[nearestIndex] = now;
					hasActive = true;
				}
			}
		}

		if (
			nextFallback.some((value, index) => value !== this.fallbackFlags[index])
		) {
			changed = true;
		}

		this.activeFlags = nextActive;
		this.fallbackFlags = nextFallback;
		this.activeTimestamps = nextTimestamps;

		let activeAnchorIndex = -1;
		let latestTimestamp = -1;
		for (let i = 0; i < nextActive.length; i++) {
			if (nextActive[i] && nextTimestamps[i] > latestTimestamp) {
				latestTimestamp = nextTimestamps[i];
				activeAnchorIndex = i;
			}
		}
		if (activeAnchorIndex === -1) {
			activeAnchorIndex = nextActive.findIndex(Boolean);
		}

		if (changed) this.updateActiveState();

		if (
			activeAnchorIndex !== -1 &&
			activeAnchorIndex !== this.lastAutoScrolledIndex
		) {
			this.lastAutoScrolledIndex = activeAnchorIndex;
			const activeItem = this.tocItems[activeAnchorIndex];
			if (activeItem) this.scrollToActiveItem(activeItem);
		}
	}

	private ensurePathLayer(tocContent: HTMLElement): {
		layer: HTMLElement;
		baseSvg: SVGSVGElement;
		activeSvg: SVGSVGElement;
		basePath: SVGPathElement;
		activePath: SVGPathElement;
		dot: HTMLElement;
	} {
		let layer = Array.from(tocContent.children).find((child) =>
			child.classList.contains("toc-path-layer"),
		) as HTMLElement | undefined;

		if (!layer) {
			layer = document.createElement("div");
			layer.className = "toc-path-layer";
			layer.setAttribute("aria-hidden", "true");
			layer.innerHTML = [
				'<svg class="toc-path-svg toc-path-base-svg" aria-hidden="true" focusable="false">',
				'<path class="toc-path-base"></path>',
				"</svg>",
				'<svg class="toc-path-svg toc-path-active-svg" aria-hidden="true" focusable="false">',
				'<path class="toc-path-active"></path>',
				"</svg>",
				'<span class="toc-path-dot"></span>',
			].join("");
			tocContent.prepend(layer);
		}

		const baseSvg = layer.querySelector<SVGSVGElement>(".toc-path-base-svg");
		const activeSvg = layer.querySelector<SVGSVGElement>(
			".toc-path-active-svg",
		);
		const basePath = layer.querySelector<SVGPathElement>(".toc-path-base");
		const activePath = layer.querySelector<SVGPathElement>(".toc-path-active");
		const dot = layer.querySelector<HTMLElement>(".toc-path-dot");
		if (!baseSvg || !activeSvg || !basePath || !activePath || !dot) {
			throw new Error("TOC path layer is incomplete");
		}

		return { layer, baseSvg, activeSvg, basePath, activePath, dot };
	}

	/**
	 * 生成连续目录路径。
	 * 每个目录项只贡献从自身文本上沿到下沿的路径段；相邻两项之间用一条三次
	 * 贝塞尔曲线衔接，因此进入子级和返回父级都不会出现断线。
	 */
	private rebuildPath(): void {
		if (this.disposed) return;
		const tocContent = document.getElementById(
			this.contentId,
		) as HTMLElement | null;
		if (!tocContent) return;
		if (this.tocItems.length === 0 || tocContent.clientHeight === 0) return;

		const positions: Array<{ top: number; bottom: number; rail: number }> = [];
		let pathData = "";
		let width = 0;
		let height = 0;

		for (let i = 0; i < this.tocItems.length; i++) {
			const item = this.tocItems[i];
			// Swup 替换容器后，旧实例可能在清理前访问到已经脱离文档的目录项。
			if (!tocContent.contains(item)) return;
			const style = getComputedStyle(item);
			const level = this.getItemDepthLevel(item);
			const rail = 8.5 + level * 8;
			const paddingTop = Number.parseFloat(style.paddingTop);
			const paddingBottom = Number.parseFloat(style.paddingBottom);
			if (!Number.isFinite(paddingTop) || !Number.isFinite(paddingBottom)) {
				return;
			}
			const top = item.offsetTop + paddingTop;
			const bottom = item.offsetTop + item.clientHeight - paddingBottom;
			if (!Number.isFinite(top) || !Number.isFinite(bottom) || bottom <= top) {
				return;
			}

			if (i === 0) {
				pathData += ` M${rail} ${top} L${rail} ${bottom}`;
			} else {
				const prev = positions[i - 1];
				pathData += ` C ${prev.rail} ${top - 4} ${rail} ${prev.bottom + 4} ${rail} ${top} L${rail} ${bottom}`;
			}

			positions.push({ top, bottom, rail });
			width = Math.max(width, rail + 8);
			height = Math.max(height, bottom);
		}

		if (width <= 0 || height <= 0) return;

		const { layer, baseSvg, activeSvg, basePath, activePath, dot } =
			this.ensurePathLayer(tocContent);

		layer.style.display = "block";
		layer.style.width = `${width}px`;
		layer.style.height = `${height}px`;
		for (const svg of [baseSvg, activeSvg]) {
			svg.setAttribute("width", String(width));
			svg.setAttribute("height", String(height));
			svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
		}
		basePath.setAttribute("d", pathData);
		activePath.setAttribute("d", pathData);
		dot.style.setProperty("offset-path", `path("${pathData}")`);

		// 与参考站一致：用路径实测长度把目录项映射到轨道坐标。
		const totalLength = basePath.getTotalLength();
		const entries: TocPathEntry[] = [];
		for (let i = 0; i < positions.length; i++) {
			const position = positions[i];
			let cursor =
				i === 0
					? 0
					: entries[i - 1].endLength + (position.top - positions[i - 1].bottom);
			cursor = Math.min(cursor, totalLength);
			while (
				cursor < totalLength &&
				basePath.getPointAtLength(cursor).y < position.top
			) {
				cursor += 0.5;
			}
			cursor = Math.min(cursor, totalLength);
			const startLength = cursor;
			entries.push({
				...position,
				startLength,
				endLength: Math.min(
					totalLength,
					startLength + (position.bottom - position.top),
				),
			});
		}

		this.activeLayer = layer;
		this.activePath = activePath;
		this.activeDot = dot;
		this.pathGeometry = { entries };
	}

	private getItemDepthLevel(item: HTMLElement): number {
		const levelClass = Array.from(item.classList).find((className) =>
			className.startsWith("toc-level-"),
		);
		return Number(levelClass?.replace("toc-level-", "")) || 0;
	}

	private scrollToActiveItem(activeItem: HTMLElement): void {
		const tocContainer = document
			.querySelector(`#${this.contentId}`)
			?.closest(".toc-scroll-container");
		if (!tocContainer) return;
		if (this.scrollTimeout) clearTimeout(this.scrollTimeout);

		this.scrollTimeout = window.setTimeout(() => {
			const containerRect = tocContainer.getBoundingClientRect();
			const itemRect = activeItem.getBoundingClientRect();
			const isVisible =
				itemRect.top >= containerRect.top &&
				itemRect.bottom <= containerRect.bottom;

			if (!isVisible) {
				const itemOffsetTop = activeItem.offsetTop;
				const containerHeight = tocContainer.clientHeight;
				const itemHeight = activeItem.clientHeight;
				const targetScroll =
					itemOffsetTop - containerHeight / 2 + itemHeight / 2;
				tocContainer.scrollTo({
					top: targetScroll,
					behavior: "smooth",
				});
			}
		}, 100);
	}

	public updateActiveState(): void {
		if (this.disposed) return;
		if (!this.tocItems.length) return;

		if (!this.pathGeometry) this.rebuildPath();

		this.tocItems.forEach((item, index) => {
			item.classList.toggle("visible", Boolean(this.activeFlags[index]));
		});

		if (
			!this.pathGeometry ||
			!this.activePath ||
			!this.activeDot ||
			!this.activeLayer
		) {
			return;
		}

		const entries = this.pathGeometry.entries;
		let firstIndex = -1;
		let lastIndex = -1;
		for (let i = 0; i < this.activeFlags.length; i++) {
			if (!this.activeFlags[i]) continue;
			if (firstIndex === -1) firstIndex = i;
			lastIndex = i;
		}
		if (firstIndex === -1 || lastIndex === -1) {
			this.activeLayer.style.setProperty("--opacity", "0");
			return;
		}

		const firstEntry = entries[firstIndex];
		const lastEntry = entries[lastIndex];
		if (!firstEntry || !lastEntry) return;

		// 复刻 Fumadocs：只有激活范围变化时才重新判断方向；同一范围内
		// 的微小往返滚动保持圆点当前所在一端，避免来回翻转。
		let isUp = false;
		const previousRange = this.lastTrackRange;
		if (previousRange) {
			isUp =
				previousRange.start > firstIndex ||
				previousRange.end > lastIndex ||
				(previousRange.start === firstIndex &&
					previousRange.end === lastIndex &&
					previousRange.isUp);
		}
		this.lastTrackRange = { start: firstIndex, end: lastIndex, isUp };

		const distance = isUp ? firstEntry.startLength : lastEntry.endLength;

		// 所有动画输入写在同一个父层上，clip-path 与圆点共享同一次状态更新。
		this.activeLayer.style.setProperty("--track-top", `${firstEntry.top}px`);
		this.activeLayer.style.setProperty(
			"--track-bottom",
			`${lastEntry.bottom}px`,
		);
		this.activeLayer.style.setProperty("--offset-distance", `${distance}px`);
		this.activeLayer.style.setProperty("--opacity", "1");
	}

	public handleClick(event: Event): void {
		event.preventDefault();
		const target = event.currentTarget as HTMLAnchorElement;
		const id = decodeURIComponent(
			target.getAttribute("href")?.substring(1) || "",
		);
		const targetElement = document.getElementById(id);

		if (targetElement) {
			const targetTop =
				targetElement.getBoundingClientRect().top +
				window.pageYOffset -
				this.scrollOffset;
			window.scrollTo({ top: targetTop, behavior: "smooth" });
		}
	}

	public bindClickEvents(): void {
		this.tocItems.forEach((item) => {
			item.addEventListener("click", this.handleClick.bind(this));
		});
	}

	private setupListeners(): void {
		window.addEventListener("resize", this.onResize);
		this.setupAnchorObserver();

		const tocContent = document.getElementById(this.contentId);
		if (tocContent && typeof ResizeObserver !== "undefined") {
			this.resizeObserver = new ResizeObserver(this.scheduleGeometry);
			this.resizeObserver.observe(tocContent);
		}
		document.fonts?.ready
			.then(() => {
				if (!this.disposed) this.scheduleGeometry();
			})
			.catch(() => undefined);
	}

	public cleanup(): void {
		this.disposed = true;
		window.removeEventListener("resize", this.onResize);
		this.resizeObserver?.disconnect();
		this.resizeObserver = null;
		this.anchorObserver?.disconnect();
		this.anchorObserver = null;
		if (this.scrollTimeout) clearTimeout(this.scrollTimeout);
		this.scrollTimeout = null;
		if (this.geometryFrame !== null) cancelAnimationFrame(this.geometryFrame);
		this.geometryFrame = null;
	}

	public render(): void {
		this.updateTOCContent();
		this.bindClickEvents();
		this.setupListeners();
		this.rebuildPath();
		this.updateActiveState();
	}

	private anchorsMatchCurrentContent(anchors: HTMLElement[]): boolean {
		const expected = computeTocItems(
			this.domHeadingsToInputs(this.getAllHeadings()),
			{ maxLevel: this.maxLevel },
		);
		if (expected.length !== anchors.length) return false;
		return expected.every(
			(item, i) => anchors[i].dataset.headingId === item.headingId,
		);
	}

	public attach(): void {
		const tocContent = document.getElementById(this.contentId);
		if (!tocContent) return;
		const anchors = Array.from(
			tocContent.querySelectorAll<HTMLElement>("a.toc-item"),
		);

		if (anchors.length === 0 || !this.anchorsMatchCurrentContent(anchors)) {
			this.render();
			return;
		}

		this.tocItems = anchors;
		this.bindClickEvents();
		this.setupListeners();
		this.rebuildPath();
		this.updateActiveState();
	}

	public init(): void {
		this.render();
	}
}

/**
 * 检查是否为文章页面
 */
export function isPostPage(): boolean {
	return window.location.pathname.includes("/posts/");
}
