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
	/** CSS clip-path uses the SVG path's bounding box, so y values need this origin offset. */
	clipOffsetY: number;
};

const ACTIVE_VIEWPORT_BOTTOM_MARGIN = 50;

export class TOCManager {
	private tocItems: HTMLElement[] = [];
	private maxLevel: number;
	private scrollTimeout: number | null = null;
	private contentId: string;
	private scrollOffset: number;

	private activePath: SVGPathElement | null = null;
	private activeDot: HTMLElement | null = null;
	private pathGeometry: TocPathGeometry | null = null;

	private resizeObserver: ResizeObserver | null = null;
	private geometryFrame: number | null = null;
	private scrollFrame: number | null = null;
	private disposed = false;
	private lastScrollY: number | null = null;
	private scrollingUp = false;

	private readonly onScroll = (): void => {
		if (this.disposed || this.scrollFrame !== null) return;
		this.scrollFrame = window.requestAnimationFrame(() => {
			this.scrollFrame = null;
			this.updateActiveState();
		});
	};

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
		this.activeDot = null;
		this.pathGeometry = null;
	}

	/** 返回当前位于视口阅读区域内的标题 id。 */
	private getVisibleHeadingIds(): string[] {
		const headingIds: string[] = [];
		const bottomLimit = window.innerHeight - ACTIVE_VIEWPORT_BOTTOM_MARGIN;

		for (const heading of this.getAllHeadings()) {
			if (!heading.id) continue;
			const rect = heading.getBoundingClientRect();
			if (rect.top < bottomLimit && rect.bottom > 0) {
				headingIds.push(heading.id);
			}
		}

		return headingIds;
	}

	/** 没有标题落在阅读区域内时，选择离视口顶部最近的一个，确保指示器不会丢失。 */
	private getNearestHeadingId(): string | null {
		let nearestId: string | null = null;
		let nearestDistance = Number.POSITIVE_INFINITY;

		for (const heading of this.getAllHeadings()) {
			if (!heading.id) continue;
			const rect = heading.getBoundingClientRect();
			const distance = Math.abs(rect.top);
			if (distance < nearestDistance) {
				nearestDistance = distance;
				nearestId = heading.id;
			}
		}

		return nearestId;
	}

	private ensurePathLayer(tocContent: HTMLElement): {
		layer: HTMLElement;
		svg: SVGSVGElement;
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
				'<svg class="toc-path-svg" aria-hidden="true" focusable="false">',
				'<path class="toc-path-base"></path>',
				'<path class="toc-path-active"></path>',
				"</svg>",
				'<span class="toc-path-dot"></span>',
			].join("");
			tocContent.prepend(layer);
		}

		const svg = layer.querySelector<SVGSVGElement>(".toc-path-svg");
		const basePath = layer.querySelector<SVGPathElement>(".toc-path-base");
		const activePath = layer.querySelector<SVGPathElement>(".toc-path-active");
		const dot = layer.querySelector<HTMLElement>(".toc-path-dot");
		if (!svg || !basePath || !activePath || !dot) {
			throw new Error("TOC path layer is incomplete");
		}

		return { layer, svg, basePath, activePath, dot };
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

		const { layer, svg, basePath, activePath, dot } =
			this.ensurePathLayer(tocContent);

		layer.style.display = "block";
		layer.style.width = `${width}px`;
		layer.style.height = `${height}px`;
		svg.setAttribute("width", String(width));
		svg.setAttribute("height", String(height));
		svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
		basePath.setAttribute("d", pathData);
		activePath.setAttribute("d", pathData);
		dot.style.setProperty("offset-path", `path("${pathData}")`);

		// 精确测量每项目录文本在整条路径上的起止位置，供圆点无抖动定位。
		const totalLength = basePath.getTotalLength();
		const lengthAtY = (targetY: number, fromLength: number): number => {
			let length = Math.min(fromLength, totalLength);
			const step = 0.5;
			while (
				length < totalLength &&
				basePath.getPointAtLength(length).y < targetY
			) {
				length = Math.min(totalLength, length + step);
			}
			return length;
		};

		const entries: TocPathEntry[] = [];
		let cursor = 0;
		for (const position of positions) {
			cursor = lengthAtY(position.top, cursor);
			const startLength = cursor;
			cursor = lengthAtY(position.bottom, cursor);
			entries.push({
				...position,
				startLength,
				endLength: cursor,
			});
		}

		const clipOffsetY = basePath.getBBox().y;
		this.activePath = activePath;
		this.activeDot = dot;
		this.pathGeometry = { entries, clipOffsetY };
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

		const visibleIds = new Set(this.getVisibleHeadingIds());
		if (visibleIds.size === 0) {
			const nearestId = this.getNearestHeadingId();
			if (nearestId) visibleIds.add(nearestId);
		}

		const activeIndices: number[] = [];
		this.tocItems.forEach((item, index) => {
			const isActive = visibleIds.has(item.dataset.headingId || "");
			item.classList.toggle("visible", isActive);
			if (isActive) activeIndices.push(index);
		});

		if (!this.pathGeometry || !this.activePath || !this.activeDot) return;
		if (activeIndices.length === 0) {
			this.activeDot.style.setProperty("--opacity", "0");
			return;
		}

		const entries = this.pathGeometry.entries;
		const firstIndex = activeIndices[0];
		const lastIndex = activeIndices[activeIndices.length - 1];
		const firstEntry = entries[firstIndex];
		const lastEntry = entries[lastIndex];
		if (!firstEntry || !lastEntry) return;

		const clipTop = firstEntry.top - this.pathGeometry.clipOffsetY;
		const clipBottom = lastEntry.bottom - this.pathGeometry.clipOffsetY;
		this.activePath.style.clipPath = `polygon(0px ${clipTop}px, 100% ${clipTop}px, 100% ${clipBottom}px, 0px ${clipBottom}px)`;

		const currentScrollY = window.scrollY;
		if (this.lastScrollY !== null) {
			if (currentScrollY < this.lastScrollY - 0.5) this.scrollingUp = true;
			else if (currentScrollY > this.lastScrollY + 0.5)
				this.scrollingUp = false;
		}
		this.lastScrollY = currentScrollY;

		const distance = this.scrollingUp
			? firstEntry.startLength
			: lastEntry.endLength;
		this.activeDot.style.setProperty("--offset-distance", `${distance}px`);
		this.activeDot.style.setProperty("--opacity", "1");

		const activeItem = this.tocItems[this.scrollingUp ? firstIndex : lastIndex];
		if (activeItem) this.scrollToActiveItem(activeItem);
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
		window.addEventListener("scroll", this.onScroll, { passive: true });
		window.addEventListener("resize", this.onResize);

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
		window.removeEventListener("scroll", this.onScroll);
		window.removeEventListener("resize", this.onResize);
		this.resizeObserver?.disconnect();
		this.resizeObserver = null;
		if (this.scrollTimeout) clearTimeout(this.scrollTimeout);
		this.scrollTimeout = null;
		if (this.geometryFrame !== null) cancelAnimationFrame(this.geometryFrame);
		this.geometryFrame = null;
		if (this.scrollFrame !== null) cancelAnimationFrame(this.scrollFrame);
		this.scrollFrame = null;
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
