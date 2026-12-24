// const fileinclude = require('gulp-file-include');


function scroll_changes() {
    if (window.scrollY > 1) {
        $("#header-parent-desktop").stop();
        document.getElementById('header-parent-desktop').classList.add('navbar_shadow');
        document.getElementById('header-parent-phone').classList.add('navbar_shadow');

    } else {
        $("#header-parent-desktop").stop();
        document.getElementById('header-parent-desktop').classList.remove('navbar_shadow');
        document.getElementById('header-parent-phone').classList.remove('navbar_shadow');
    }
}

function On_Scroll() {
    scroll_changes();
}
var elementIsClicked = false; // declare the variable that tracks the state
function clickHandler() { // declare a function that updates the state
    if (elementIsClicked == false) {
        document.getElementById('phone-navbar-toggle-button').classList.add('phone_extra_navbar_shadow');
        elementIsClicked = true;
    } else {
        document.getElementById('phone-navbar-toggle-button').classList.remove('phone_extra_navbar_shadow');
        elementIsClicked = false;
    }
}

var element = document.getElementById('phone-collapse-button'); // grab a reference to your element
element.addEventListener('click', clickHandler); // associate the function above with the click event



function sleep(time) {
    return new Promise((resolve) => setTimeout(resolve, time));

}
$(document).ready(function () {

    $('.first-button').on('click', function () {

        $('.animated-icon1').toggleClass('open');
    });
    $('.second-button').on('click', function () {

        $('.animated-icon2').toggleClass('open');
    });
    $('.third-button').on('click', function () {

        $('.animated-icon3').toggleClass('open');
    });
});



$(document).ready(function () {
    $("#recommendation").on('keyup', function (e) {
        $(".check-number").text(1000 - $('#recommendation').val().length);
    });
});


$(document).ready(function () {
    $("#recommendation-phone").on('keyup', function (e) {
        $(".check-number-phone").text(1000 - $('#recommendation-phone').val().length);
    });
});

$(document).ready(function () {
    $("#feedback-description").on('keyup', function (e) {
        $(".check-number").text(1000 - $('#feedback-description').val().length);
    });
});

function facebook() {
    window.open("https://www.facebook.com/NisoDyn");
}
function linkedin() {
    window.open("https://www.linkedin.com/company/niso-dynamic");
}
function instagram() {
    window.open("https://www.instagram.com/nisodynamic");
}
function email() {
    window.open("mailto:support@nisodynamic.com");
}

function phone_collapse_button() {
    document.getElementById('phone-collapse-button').style.setProperty("pointer-events", "none");

    sleep(400).then(() => {
        document.getElementById('phone-collapse-button').style.setProperty("pointer-events", "all");
    });
}
$(function () {
    $(document).mouseup(function (e) {
        var container = $("#header-parent-phone");
        if ($('.open').length != 0) {
            if (!container.is(e.target) && container.has(e.target).length === 0) {
                if ($('#header-parent-phone').length != 0) {
                    document.getElementById('check-togglebar').click();

                } else if ($('#landingpage').length != 0) {

                } else if ($('#middle-text').length != 0) {
                }

            } else {

            }
        }
    });
});


let d_l_hover = document.getElementById("SERVICES");
$(function () {
    d_l_hover.addEventListener("mouseover", function (event) {

        d_l_hover.classList.add('hoverd');

        run_animation();

    });
});


function run_animation() {

    document.getElementById('DSERVICES').style.setProperty("display", "block");

    if ($('.hoverd').length != 0) {

        d_l_hover.style.setProperty("display", "block");
        $("#DSERVICES").stop();
        $("#DSERVICES").animate({ opacity: "1" });
        is_hoverd = false;
    }
}
$(function () {
    $(document).mouseover(function (e) {

        var container = $("#li-SERVICES");
        if ($('#li-SERVICES').length != 0) {

            if (!container.is(e.target) && container.has(e.target).length === 0) {
                $("#DSERVICES").stop();
                $("#DSERVICES").animate({ opacity: "0" }, function () {
                    document.getElementById('DSERVICES').style.setProperty("display", "none");
                });
                document.getElementById('flash-top-box').style.setProperty("border-bottom-color", "#fff");
                d_l_hover.classList.remove('hoverd');
            }
        }
    });
});
let first_drop_down_links = document.getElementById("first-drop-down-links-services");

$(function () {
    first_drop_down_links.addEventListener("mouseover", function (event) {

        document.getElementById('flash-top-box').style.setProperty("border-bottom-color", "lightgray");
    });
});

$(function () {
    $(document).mouseover(function (e) {
        var container = $("first-drop-down-links-services");
        if (!container.is(e.target) && container.has(e.target).length === 0) {
            if ($('.hoverd').length == 0) {

                document.getElementById('flash-top-box').style.setProperty("border-bottom-color", "#fff");
            }

        }

    });
});

$(function () {
    $(document).mouseover(function (e) {
        var container = $(".not-first-links");
        if (container.is(e.target) && container.has(e.target).length === 0) {
            document.getElementById('flash-top-box').style.setProperty("border-bottom-color", "#fff", "important");
        }

    });
});

$(function () {
    $(document).mouseover(function (e) {
        var container = $("#SERVICES");
        if (container.is(e.target) && container.has(e.target).length === 0) {
            document.getElementById('flash-top-box').style.setProperty("border-bottom-color", "#fff", "important");
        }

    });
});
