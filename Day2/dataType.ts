let options: {
	timeout?: number;
	force?: boolean;
};
function clickElement(selector: string, options?: { timeout?: number; force?: boolean }): void {
	console.log(`Clicking ${selector} with timeout ${options?.timeout || 5000}ms and force=${options?.force}.`);
}
// clickElement("#submit-button");
// clickElement("#submit-button", { timeout: 6000, force: true });
function filterAndCleanElementTexts(texts: string[]): string[] {
	const cleanText = texts.map((text) => text.trim().toUpperCase()).filter((text): text is string => !!text);
	return [...new Set(cleanText)]; // xóa phần tử trùng lặp = cách set lại mảng
	// console.log(filterAndCleanElementTexts(["  Hello));
}
// console.log(filterAndCleanElementTexts(["  Hello  ", "  World  ", "   ", " TypeScript  ", "HELLO", "World"]));
function validateMenuItems(actualItems: string[], expectedItems: string[]): boolean {
	let isChecked = false;
	if (actualItems.length == expectedItems.length) {
		isChecked = true;
	}
	isChecked = actualItems.every((item, index) => item.toLowerCase() === expectedItems[index].toLowerCase());
	return isChecked;
}
const actualItems: string[] = ["Home", "Products", "Contact"];
const expectedItems: string[] = ["home1", "products", "contact"];
console.log(validateMenuItems(actualItems, expectedItems));
