const icons = document.querySelectorAll(".img_info");
const cards = document.querySelectorAll("#info_box section");

const iconAnimations = [];

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

    // Flytande ikoner
    icons.forEach((icon, index) => {

        const animation = icon.animate(
            [
                { transform: "translateY(0px)" },
                { transform: "translateY(-10px)" },
                { transform: "translateY(0px)" }
            ],
            {
                duration: 3000,
                iterations: Infinity,
                easing: "ease-in-out",
                delay: index * 300
            }
        );

        iconAnimations.push(animation);

    });


    // Informationskorten visas ett i taget
    cards.forEach((card, index) => {

        card.animate(
            [
                {
                    opacity: 0,
                    transform: "translateY(30px)"
                },
                {
                    opacity: 1,
                    transform: "translateY(0px)"
                }
            ],
            {
                duration: 600,
                delay: index * 200,
                fill: "backwards"
            }
        );

    });

}