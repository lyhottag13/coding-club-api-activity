enum CODES {
    level1
};

console.log("Bun is serving!");

try {
    Bun.serve({
        port: 3001,
        hostname: "0.0.0.0",
        routes: {
            "/": Response.redirect("/guide"),
            "/guide": new Response(Bun.file("./views/guide.html")),
            "/false/thebeginning": new Response(Bun.file("./views/level1.html")), // First page
            "/true/thebeginning": Response.redirect("/somewhereelse"),            // Redirect to the second page.
            "/somewhereelse": new Response(Bun.file("./views/level2.html")),      // Second page
            "/anotherplace": new Response(Bun.file("./views/level3.html")),       // Third page
            "/thefinalchallenge": new Response(Bun.file("./views/level4.html")),  // Fourth page (final)

            "/api/board": {
                GET: req => {
                    return Response.json({});
                },
                POST: async (req) => {
                    try {
                        const body = await req.json() as { code: string };
                        if (body.code === "yugoslavia") {
                            return Response.json({
                                next_url: "anotherplace"
                            });
                        } else {
                            return Response.json({
                                message: "Oops, wrong code!"
                            });
                        }
                    } catch (err) {
                        console.log(err);
                        return Response.json({
                            message: "Oops! Something went wrong!"
                        });
                    }
                }
            },
            "/api/put": {
                GET: Response.json({
                    code: "You used a GET, use something else!"
                }),
                PUT: async (req) => {
                    try {
                        const body = await req.json() as { code: string };
                        if (body.code === "put") {
                            return Response.json({
                                next_url: "thefinalchallenge"
                            });
                        } else {
                            return Response.json({
                                message: "Wrong code!"
                            });
                        }
                    } catch (err) {
                        return Response.json({
                            message: "Something went wrong with your call!"
                        });
                    }
                }
            },
            "/api/final": {
                GET: Response.json({
                    code: "You used a GET, use something else!"
                }),
                POST: async (req) => {
                    try {
                        const body = await req.json() as { code: string };
                        if (body.code === "leo!") {
                            return Response.json({
                                say_this: "I am the winner of the 2026 Coding Club Scavenger Hunt activity and the Coding Club is awesome!"
                            });
                        } else {
                            return Response.json({
                                message: "Wrong code!"
                            });
                        }
                    } catch (err) {
                        return Response.json({
                            message: "Something went wrong with your call!"
                        });
                    }
                }
            },
            "/api/*": Response.json({
                message: "You did something wrong with the API!"
            }),
            "/404": new Response("You made a mistake!"),
            "/*": async (req) => {
                const url = new URL(req.url);
                const fileName = url.pathname.split("/").at(-1);
                const file = Bun.file(`./public/${fileName}`);
                if (await file.exists()) {
                    return new Response(Bun.file(`./public/${fileName}`));
                } else {
                    return Response.redirect("/404");
                }
            }
        }
    });
} catch (err) {
    console.log(err);
}