function exporinatt(base = 1000, attempt = 0, max = 10000) {

    const main = base * Math.pow(2, attempt);

    const minjitter = Math.min(main, max);

    const rand = Math.floor(Math.random() * minjitter);

    return rand;
}


export function expotional(
    fn,
    base = 1000,
    attempts = 5,
    max = 10000
) {

    return async function (...args) {

        for (let i = 0; i < attempts; i++) {

            try {

                console.log(`Attempt ${i + 1}`);

                return await fn(...args);

            } catch (error) {

                console.log(
                    `❌ Attempt ${i + 1} failed:`,
                    error.message
                );

                if (i === attempts - 1) {
                    throw error;
                }

                const expo = exporinatt(base, i, max);

                console.log(`⏳ Retry after ${expo}ms`);

                await new Promise(resolve =>
                    setTimeout(resolve, expo)
                );
            }
        }
    };
}