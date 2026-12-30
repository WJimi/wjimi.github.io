// 下载并校验构建所需的完整字体源文件。
// 这些 TTF 只用于构建时子集化：缓存在 public/assets/fonts/lxgw-wenkai/，
// 已被 .gitignore 排除；最终部署只包含子集后的 WOFF2。

import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";

const TARGET_DIR = path.resolve("public/assets/fonts/lxgw-wenkai");
const VERSION = "v1.530";
const REPOSITORY = "lxgw/LxgwWenKai";
const RAW_BASE = `https://raw.githubusercontent.com/${REPOSITORY}`;

type FontSource = {
	fileName: string;
	sha256: string;
	urls: string[];
};

// 版本固定为 v1.530，并同时校验官方 SHA-256。
// 先使用标签地址；部分网络无法访问标签地址时，再从 main 获取同一文件并依靠哈希确认版本。
const FONT_SOURCES: FontSource[] = [
	{
		fileName: "LXGWWenKai-Regular.ttf",
		sha256: "2d73eea94ad808999d90c0000c239a84a33b09d4bc6ab6c5b8bbf1eda8a7fc8b",
		urls: [
			`${RAW_BASE}/${VERSION}/fonts/TTF/LXGWWenKai-Regular.ttf`,
			`${RAW_BASE}/main/fonts/TTF/LXGWWenKai-Regular.ttf`,
		],
	},
	{
		fileName: "LXGWWenKai-Medium.ttf",
		sha256: "f4b8a34d1f838fe411540cb7c97b1c384ac9738a876c4104500bc42508b2312a",
		urls: [
			`${RAW_BASE}/${VERSION}/fonts/TTF/LXGWWenKai-Medium.ttf`,
			`${RAW_BASE}/main/fonts/TTF/LXGWWenKai-Medium.ttf`,
		],
	},
];

function sha256(buffer: Buffer): string {
	return crypto.createHash("sha256").update(buffer).digest("hex");
}

async function hasValidCachedFont(
	target: string,
	expectedSha256: string,
): Promise<boolean> {
	try {
		const existing = await fs.readFile(target);
		if (sha256(existing) === expectedSha256) return true;

		console.warn(
			`[fonts] Cache mismatch for ${path.basename(target)}; replacing it.`,
		);
		await fs.unlink(target);
		return false;
	} catch (error) {
		if ((error as NodeJS.ErrnoException).code === "ENOENT") return false;
		throw error;
	}
}

async function downloadFont(font: FontSource, target: string): Promise<void> {
	let lastError: unknown;

	for (const url of font.urls) {
		try {
			console.log(`[fonts] Downloading ${font.fileName} from ${url}`);
			const response = await fetch(url, {
				redirect: "follow",
				signal: AbortSignal.timeout(300_000),
			});

			if (!response.ok) {
				throw new Error(`HTTP ${response.status} ${response.statusText}`);
			}

			const buffer = Buffer.from(await response.arrayBuffer());
			const digest = sha256(buffer);
			if (digest !== font.sha256) {
				throw new Error(
					`SHA-256 mismatch: expected ${font.sha256}, got ${digest}`,
				);
			}

			const temporaryTarget = `${target}.download`;
			await fs.writeFile(temporaryTarget, buffer);
			await fs.rename(temporaryTarget, target);
			console.log(
				`[fonts] Saved ${font.fileName} (${(buffer.length / 1024 / 1024).toFixed(2)} MiB)`,
			);
			return;
		} catch (error) {
			lastError = error;
			console.warn(
				`[fonts] Download failed for ${font.fileName} from ${url}: ${error instanceof Error ? error.message : String(error)}`,
			);
		}
	}

	throw new Error(
		`Unable to obtain ${font.fileName}. Place the official ${VERSION} file at ${target} and retry. Cause: ${lastError instanceof Error ? lastError.message : String(lastError)}`,
	);
}

async function main(): Promise<void> {
	await fs.mkdir(TARGET_DIR, { recursive: true });

	for (const font of FONT_SOURCES) {
		const target = path.join(TARGET_DIR, font.fileName);
		if (await hasValidCachedFont(target, font.sha256)) continue;
		await downloadFont(font, target);
	}
}

main().catch((error: unknown) => {
	console.error(
		`[fonts] Could not prepare font sources: ${error instanceof Error ? error.message : String(error)}`,
	);
	process.exitCode = 1;
});
