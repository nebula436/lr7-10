$(document).ready(createNavigation);

function createNavigation() {
    let navigation = $("<nav></nav>").addClass("lab-navigation");
    navigation.attr("aria-label", "Навігація");

    let homeLink = $("<a></a>");
    homeLink.attr("href", "../index.html");
    homeLink.text("← Головне меню");

    let labTitle = $("<span></span>").text($("title").text());
    navigation.append(homeLink);
    navigation.append(labTitle);
    $("body").prepend(navigation);
}
