type User = { id: number; name: string; active: boolean };
function fetchUser(id: number): Promise<User> {
	return new Promise((resolve, reject) => {
		setTimeout(() => {
			if (id <= 0) {
				reject(new Error("ID không hợp lệ"));
				return;
			}
			resolve({ id, name: "GAM", active: true });
		}, 800);
	});
}
async function getUserSummary(id: number): Promise<string> {
	try {
		const user = await fetchUser(id);
		return `User Summary: ID=${user.id}, Name=${user.name}, Active=${user.active}`;
	} catch (error) {
		if (error instanceof Error) {
			return `Error: ${error.message}`;
		}
		return "ID không hợp lệ";
	}
}

async function main() {
	const summary1 = await getUserSummary(1);
	console.log(summary1);
	// User Summary: ID=1, Name=GAM, Active=true
	const summary2 = await getUserSummary(-1);
	console.log(summary2);
	// Error: ID không hợp lệ
}

main();
// Viết hàm getUserSummary(id: number): Promise<string> dùng async/await và try/catch.
