import { useEffect } from "react";
import { gsap } from "gsap";

export default function CursorTrail() {
    useEffect(() => {
        const svgns = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(svgns, "svg");

        svg.setAttribute("id", "cursor-svg");
        svg.style.position = "fixed";
        svg.style.top = 0;
        svg.style.left = 0;
        svg.style.width = "100vw";
        svg.style.height = "100vh";
        svg.style.pointerEvents = "none";
        svg.style.zIndex = 9999;
        document.body.appendChild(svg);

        const ease = 0.75;
        const pointer = {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2,
        };

        window.addEventListener("mousemove", (e) => {
            pointer.x = e.clientX;
            pointer.y = e.clientY;
        });

        let leader = (prop) => (prop === "x" ? pointer.x : pointer.y);
        const total = 100;

        for (let i = 0; i < total; i++) {
            leader = createLineFollower(leader, i);
        }

        function createLineFollower(leader, i) {
            const line = document.createElementNS(svgns, "line");
            svg.appendChild(line);
            line.setAttribute("stroke", "#d4202f");
            line.setAttribute("stroke-width", "3");
            line.setAttribute("x1", "0");
            line.setAttribute("y1", "0");
            line.setAttribute("x2", "0");
            line.setAttribute("y2", "0");
            line.style.opacity = (total - i) / total;

            const pos = gsap.getProperty(line);

            gsap.set(line, { x: -15, y: -15 });

            gsap.to(line, {
                duration: 1000,
                x: "+=1",
                y: "+=1",
                repeat: -1,
                ease: "none",
                modifiers: {
                    x: () => {
                        const x = pos("x");
                        const lx = leader("x");
                        const newX = x + (lx - x) * ease;
                        line.setAttribute("x2", lx - newX);
                        return newX;
                    },
                    y: () => {
                        const y = pos("y");
                        const ly = leader("y");
                        const newY = y + (ly - y) * ease;
                        line.setAttribute("y2", ly - newY);
                        return newY;
                    },
                },
            });

            return gsap.getProperty(line);
        }

        return () => {
            svg.remove();
            window.removeEventListener("mousemove", () => { });
        };
    }, []);

    return null;
}
