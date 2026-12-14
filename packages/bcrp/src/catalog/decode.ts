// The catalog mixes Windows-1252 and UTF-8 bytes in the same file.
const utf8 = new TextDecoder("utf-8");
const windows1252 = new TextDecoder("windows-1252");

function utf8Length(bytes: Uint8Array, start: number): number {
	const lead = bytes[start] ?? 0;
	const length = lead >= 0xc2 && lead <= 0xdf ? 2 : lead >= 0xe0 && lead <= 0xef ? 3 : 0;
	for (let index = 1; index < length; index++) {
		if (((bytes[start + index] ?? 0) & 0xc0) !== 0x80) return 0;
	}
	return length;
}

export function decodeCatalog(bytes: Uint8Array): string {
	const parts: string[] = [];
	let pending = 0;
	let index = 0;

	while (index < bytes.length) {
		const length = utf8Length(bytes, index);
		if (length === 0) {
			index++;
			continue;
		}
		parts.push(windows1252.decode(bytes.subarray(pending, index)));
		parts.push(utf8.decode(bytes.subarray(index, index + length)));
		index += length;
		pending = index;
	}
	parts.push(windows1252.decode(bytes.subarray(pending)));

	return parts.join("");
}
