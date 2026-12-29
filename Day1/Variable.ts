function getTestConfig(): void {
	let baseUrl: string = "https://demoqa.com/";
	let timeout: number = 30000;
	let isHeadless: boolean = true;
	console.log(`Running test on ${baseUrl} with timeout ${timeout}ms (Headless: ${isHeadless})`);
}
console.log(getTestConfig());
