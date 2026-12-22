let startbutton = document.getElementsByClassName("startbutton")[0]
let startmenu = document.getElementsByClassName("startmenu")[0]
let searchbutton = document.getElementsByClassName("searchbutton")[0]
let searchmenu = document.getElementsByClassName("searchmenu")[0]
let widgetsbutton = document.getElementsByClassName("widgetsbutton")[0]
let taskbariconsleft = document.getElementsByClassName("taskbariconsleft")[0]
let widgetsmenu = document.getElementsByClassName("widgetsmenu")[0]
let timeanddate = document.getElementsByClassName("timeanddate")[0]
let calendarandnotifications = document.getElementsByClassName("calendarandnotifications")[0]
let actioncentericons = document.getElementsByClassName("actioncentericons")[0]
let actioncenter = document.getElementsByClassName("actioncenter")[0]

function highlight(buttonname) {
	buttonname.style.backgroundColor = "var(--hover-color)"
}

function nohighlight(buttonname) {
	buttonname.style.backgroundColor = ""
}

startbutton.addEventListener("click", () => {

	if (startmenu.style.bottom == "55px") {
		startmenu.style.bottom = "-100%"
		nohighlight(startbutton);
	}
	else {
		startmenu.style.bottom = "55px"
		highlight(startbutton);
	}
})

searchbutton.addEventListener("click", () => {

	if (searchmenu.style.bottom == "55px") {
		searchmenu.style.bottom = "-100%"
		nohighlight(searchbutton);
	}
	else {
		searchmenu.style.bottom = "55px"
		highlight(searchbutton);
	}
})

widgetsbutton.addEventListener("click", () => {

	if (widgetsmenu.style.left == "10px") {
		widgetsmenu.style.left = "-1000px"
		nohighlight(widgetsbutton);
	}
	else {
		widgetsmenu.style.left = "10px"
		highlight(widgetsbutton);
	}
})

timeanddate.addEventListener("click", () => {

	if (calendarandnotifications.style.right == "3px") {
		calendarandnotifications.style.right = "-100%"
		nohighlight(timeanddate);
	}
	else {
		calendarandnotifications.style.right = "3px"
		highlight(timeanddate);
	}
})

actioncentericons.addEventListener("click", () => {

	if (actioncenter.style.right == "3px") {
		actioncenter.style.right = "-100%"
		nohighlight(actioncentericons);
	}
	else {
		actioncenter.style.right = "3px"
		highlight(actioncentericons);
	}
})

window.addEventListener('mouseup', function (e) {
	if (!event.target.closest(".startmenu") && !event.target.closest(".startbutton")) {
		startmenu.style.bottom = "-100%";
		nohighlight(startbutton);
	}
});

window.addEventListener('mouseup', function (e) {
	if (!event.target.closest(".searchmenu") && !event.target.closest(".searchbutton")) {
		searchmenu.style.bottom = "-100%";
		nohighlight(searchbutton);
	}
});

window.addEventListener('mouseup', function (e) {
	if (!event.target.closest(".widgetsmenu") && !event.target.closest(".widgetsbutton")) {
		widgetsmenu.style.left = "-1000px";
		nohighlight(widgetsbutton);
	}
});

window.addEventListener('mouseup', function (e) {
	if (!event.target.closest(".calendarandnotifications") && !event.target.closest(".timeanddate")) {
		calendarandnotifications.style.right = "-100%";
		nohighlight(timeanddate);
	}
});

window.addEventListener('mouseup', function (e) {
	if (!event.target.closest(".actioncenter") && !event.target.closest(".actioncentericons")) {
		actioncenter.style.right = "-100%";
		nohighlight(actioncentericons);
	}
});
function toggleWin11QS(el) {
  el.classList.toggle("active");
  const type = el.getAttribute("data-toggle");

  if (type === "nightlight") {
    document.body.classList.toggle("night-light", el.classList.contains("active"));
  }

  if (type === "airplane" && el.classList.contains("active")) {
    document.querySelector('[data-toggle="wifi"]')?.classList.remove("active");
    document.querySelector('[data-toggle="bluetooth"]')?.classList.remove("active");
  }
}

function updateWin11Slider(slider) {
  const min = Number(slider.min) || 0;
  const max = Number(slider.max) || 100;
  const val = Number(slider.value);
  const pct = ((val - min) / (max - min)) * 100;
  slider.style.background = `linear-gradient(to right, #60cdff ${pct}%, rgba(255, 255, 255, 0.25) ${pct}%)`;
}

function changeBrightness(val) {
  document.documentElement.style.filter = `brightness(${val}%)`;
}

function changeVolume(val) {
  const svg = document.getElementById("vol-svg");
  if (!svg) return;
  if (val == 0) {
    svg.innerHTML = '<path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>';
  } else if (val < 50) {
    svg.innerHTML = '<path d="M18.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM5 9v6h4l5 5V4L9 9H5z"/>';
  } else {
    svg.innerHTML = '<path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>';
  }
}

// Initialize sliders and live Chromebook battery tracking
function initWin11QS() {
  document.querySelectorAll(".win11-range").forEach(updateWin11Slider);

  if ("getBattery" in navigator) {
    navigator.getBattery().then((battery) => {
      const updateBatteryStatus = () => {
        const pct = Math.round(battery.level * 100);
        const textEl = document.getElementById("qs-battery-text");
        const svgEl = document.getElementById("qs-battery-svg");

        if (textEl) {
          textEl.textContent = battery.charging ? `${pct}% (Charging)` : `${pct}%`;
        }

        if (svgEl) {
          if (battery.charging) {
            svgEl.innerHTML = '<path d="M15.67 4H14V2h-4v2H8.33C7.6 4 7 4.6 7 5.33v15.33C7 21.4 7.6 22 8.33 22h7.33c.74 0 1.34-.6 1.34-1.33V5.33C17 4.6 16.4 4 15.67 4zM11 20v-5.5H9L13 7v5.5h2L11 20z"/>';
          } else {
            svgEl.innerHTML = '<path d="M15.67 4H14V2h-4v2H8.33C7.6 4 7 4.6 7 5.33v15.33C7 21.4 7.6 22 8.33 22h7.33c.74 0 1.34-.6 1.34-1.33V5.33C17 4.6 16.4 4 15.67 4z"/>';
          }
        }
      };

      updateBatteryStatus();
      battery.addEventListener("levelchange", updateBatteryStatus);
      battery.addEventListener("chargingchange", updateBatteryStatus);
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initWin11QS);
} else {
  initWin11QS();
}
