/**
 * TOC 共享逻辑（无 DOM 依赖，服务端/客户端通用）
 *
 * 服务端：SidebarTOC.astro / FloatingTOC.astro 用 Astro 的 headings 计算目录项。
 * 客户端：TOCManager 用 DOM 遍历得到的 headings 计算目录项。
 */

export interface TocInput {
	/** 标题层级（h1=1, h2=2, ...） */
	depth: number;
	/** 标题锚点 id（等于渲染后 heading 的 id） */
	slug: string;
	/** 标题纯文本 */
	text: string;
}

export interface TocItem {
	headingId: string;
	href: string;
	/** 0=最浅层, 1=次层, 2=更深层，对应 .toc-level-* */
	depthLevel: 0 | 1 | 2;
	text: string;
}

/**
 * 根据标题列表计算目录项。
 * 仅保留相对最小标题深度的三层结构，供目录轨道与链接共用。
 */
export function computeTocItems(
	headings: TocInput[],
	opts: { maxLevel: number },
): TocItem[] {
	if (!headings || headings.length === 0) return [];

	let minDepth = 10;
	for (const h of headings) {
		minDepth = Math.min(minDepth, h.depth);
	}

	const filtered = headings.filter((h) => h.depth < minDepth + opts.maxLevel);
	const items: TocItem[] = [];

	for (const h of filtered) {
		if (!h.slug) continue;

		const depth = h.depth;
		const depthLevel: 0 | 1 | 2 =
			depth === minDepth ? 0 : depth === minDepth + 1 ? 1 : 2;
		const text = (h.text || "").replace(/#+\s*$/, "").trim() || h.slug;

		items.push({
			headingId: h.slug,
			href: `#${h.slug}`,
			depthLevel,
			text,
		});
	}

	return items;
}

/**
 * 转义 HTML 属性值，避免标题中的引号破坏属性
 */
export function escapeHtmlAttr(value: string): string {
	return value
		.replace(/&/g, "&amp;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&#39;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;");
}

/** 转义目录标题纯文本，供客户端重建目录时安全写入。 */
function escapeHtmlText(value: string): string {
	return value
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;");
}

/**
 * 生成单个目录项 HTML（SSR 与客户端 fallback 共用）。
 * 树形连接线由 TOCManager 根据真实 DOM 尺寸绘制为连续路径。
 */
export function renderTocItemHTML(item: TocItem): string {
	const escapedText = escapeHtmlAttr(item.text);
	return `<a href="${escapeHtmlAttr(item.href)}" class="toc-item toc-level-${item.depthLevel}" data-heading-id="${escapeHtmlAttr(item.headingId)}" data-no-swup aria-label="${escapedText}" title="${escapedText}"><span class="toc-label">${escapeHtmlText(item.text)}</span></a>`;
}
