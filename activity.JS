function showTime() {
    var date = new Date();
    var h = date.getHours();
    var m = date.getMinutes();
    var s = date.getSeconds();
    var session = "AM";

    if(h > 12) {
        h = h - 12;
        session = "PM";

    }

    h = (h < 10) ? "o" + h : h;
    m= (m < 10) ? "o" + m: m;
    s= (s < 10) ? "o" + s : s;

    var time = h + ":" + m + s + "" + session;
    document.getElementById("MyClockDisplay").innerText = time;
    setTimeout(showTime, 1000);

}

showTime();