// Compares each value of official-values.json with the one in force today; exits 1 when one differs.
// A refusal (HTTP 429, 5xx) or a network failure says nothing about the value: it warns and the build stays green.
import fs from 'node:fs';

const API = 'https://changedon.com/api/v1/check_reference_value';

/** The answer for one value, or null when changedon.com could not be asked. */
async function check(reference, value) {
	const query = new URLSearchParams({ reference, value });
	const response = await fetch(`${API}?${query}`).catch((cause) => ({ status: 0, cause }));
	if (!response.status || response.status === 429 || response.status >= 500) {
		console.log(`::warning file=official-values.json::${reference} not checked: ${response.cause ?? `HTTP ${response.status}`}`);
		return null;
	}
	const { result, error } = await response.json();
	if (!response.ok || error) throw new Error(`${reference}: ${error ?? `HTTP ${response.status}`}`);
	if (typeof result.believed?.matches !== 'boolean') throw new Error(`${reference}: no value to compare, check the code`);
	return result;
}

const values = JSON.parse(fs.readFileSync(new URL('official-values.json', import.meta.url), 'utf8'));
for (const [reference, value] of Object.entries(values)) {
	const answer = await check(reference, value);
	if (!answer) continue;
	const { name, value: inForce, since, previous, next, believed, cite } = answer;
	const change = `since ${since}${previous ? `, before ${previous.value}` : ''}`;
	if (believed.matches) console.log(`ok: ${name} is ${value} ${change}`);
	else {
		console.error(`::error file=official-values.json::${name} is ${inForce} ${change}, the file says ${value} (${cite.url})`);
		process.exitCode = 1;
	}
	if (next) console.log(`    next: ${next.value} from ${next.from}`);
}
