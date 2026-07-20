⏺ localStorage.setItem() always returns undefined in JavaScript — that's by spec. So seeing "localStorage write returned undefined" is not itself the error; it
means the code checked the return value to determine success, which is the wrong approach.

The real problem is twofold:
-- snip --
