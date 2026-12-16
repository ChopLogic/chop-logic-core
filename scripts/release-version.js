const bump = process.argv[2];

import("@choplogic/release-tooling")
	.then(({ runReleaseVersion }) => runReleaseVersion(bump))
	.catch((error) => {
		const message = error instanceof Error ? error.message : String(error);
		console.error(`Release failed: ${message}`);
		process.exitCode = 1;
	});
