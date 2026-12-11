let labs = [
    {
        "number": 7,
        "title": "Магічна куля",
        "description": "Введіть запитання та натисніть на кулю, щоб отримати випадкову відповідь.",
        "color": "purple",
        "icon": "<span class=\"orb\"></span>"
    },
    {
        "number": 8,
        "title": "Більше число",
        "description": "Змагайтеся з комп’ютером. Переможе той, хто першим набере три бали.",
        "color": "blue",
        "icon": "<span class=\"number-icon\">8</span><span class=\"number-icon second\">3</span>"
    },
    {
        "number": 9,
        "title": "Гра «21»",
        "description": "Згенеруйте карти за три спроби та порівняйте суму очок із комп’ютером.",
        "color": "rose",
        "icon": "<span class=\"playing-card\">A♠</span><span class=\"playing-card red\">K♥</span>"
    },
    {
        "number": 10,
        "title": "Однорукий бандит",
        "description": "Отримайте ряд однакових фруктів за три спроби. Навчальна гра без ставок.",
        "color": "green",
        "icon": "<img alt=\"\" src=\"lab10/img/cherry.png\"/>"
    }
];

$(document).ready(init);

function init() {
    for (let i = 0; i < labs.length; i++) {
        let lab = labs[i];
        let card = $("<article></article>").addClass("app-card");
        let top = $("<div></div>").addClass("app-top");
        let icon = $("<div></div>").addClass("app-icon " + lab.color);
        icon.attr("aria-hidden", "true").html(lab.icon);
        top.append(icon);
        top.append($("<span></span>").addClass("lab-label").text("ЛР №" + lab.number));
        card.append(top);
        card.append($("<h2></h2>").text(lab.title));
        card.append($("<p></p>").text(lab.description));

        let link = $("<a></a>").addClass("open-button");
        link.attr("href", "lab" + lab.number + "/index.html");
        link.text("Відкрити застосунок");
        link.append('<span aria-hidden="true">→</span>');
        card.append(link);
        $(".apps").append(card);
    }
}
