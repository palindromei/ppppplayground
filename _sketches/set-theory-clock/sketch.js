/*
Set Theory Clock

Inspired by Dieter Binninger's
"Mengenlehreuhr" in Berlin, Germany

made with <3 by Christian Morrow
at Parsons School of Design
in New York City, 2026

HOW TO READ:
SECONDS: Top circular light toggles every second.
OFF for even seconds, ON for odd seconds.

HOURS: The middle two rows in red are for hours.
Each light in the upper row represents 5 hours.
Each light in the lower row represents 1 hour.

MINUTES: The bottom two rows in yellow represent minutes.
Each light in the upper row represents 5 minutes.
Each light in the lower row represents 1 minute.
Red lights represent 15, 30, and 45 minutes respectively.
*/

const AMBER_ON = "#f0b000";
const AMBER_OFF = "#a8611a";
const RED_ON = "#c1121f";
const RED_OFF = "#6c092c";

//y values for rows
const Y1 = 190;
const Y2 = 292;
const Y3 = 394;
const Y4 = 496;

//x values for columns
const X1 = 112;
const X2 = 209;
const X3 = 306;
const X4 = 403;

const LW = 84; // lamp width
const LH = 58; // lamp height

const CR = 18; // corner radius

const XSET = [112, 209, 306, 403];
const XSETMIN = [112, 148, 184, 219, 255, 290, 326, 361, 396, 430, 463];

function setup() {
    createCanvas(600, 600);
};

function drawOff() {
    fill (RED_OFF);
    for (let i = 0; i < XSET.length; i++) {
        if(i == 0){
            rect(XSET[i], Y1, LW, LH, CR, 0, 0, CR);
        } else if(i==3) {
            rect(XSET[i], Y1, LW, LH, 0, CR, CR, 0);
        } else {
            rect(XSET[i], Y1, LW, LH);
        };
    };

    for (let i = 0; i < XSET.length; i++) {
        if(i == 0){
            rect(XSET[i], Y2, LW, LH, CR, 0, 0, CR);
        } else if(i==3) {
            rect(XSET[i], Y2, LW, LH, 0, CR, CR, 0);
        } else {
            rect(XSET[i], Y2, LW, LH);
        };
    };

    for (let i = 0; i < XSETMIN.length; i++) {
        fill(AMBER_OFF);
        if(i == 0){
            rect(XSETMIN[i], Y3, 22, 58, CR, 0, 0, CR);
        } else if(i==10) {
            rect(XSETMIN[i], Y3, 22, 58, 0, CR, CR, 0);
        } else if(i == 2 || i == 5 || i == 8) {
            fill(RED_OFF);
            rect(XSETMIN[i], Y3, 22, 58);
        } else {
            rect(XSETMIN[i], Y3, 22, 58);
        };
    };

    fill(AMBER_OFF);
    for (let i = 0; i < XSET.length; i++) {
        if(i == 0){
            rect(XSET[i], Y4, LW, LH, CR, 0, 0, CR);
        } else if(i==3) {
            rect(XSET[i], Y4, LW, LH, 0, CR, CR, 0);
        } else {
            rect(XSET[i], Y4, LW, LH);
        };
    };
};


function draw() {
    background("#83898f");
    drawOff();

    now = new Date();
    sec = now.getSeconds();
    mins = now.getMinutes();
    hr = now.getHours();
    fhr = Math.trunc(hr/5); //fractional hours (for upper row lamps)
    fmin = Math.trunc(mins/5); //fractional minutes (for upper row lamps)
    

    noStroke();

    if(sec % 2 == 0){
        fill(AMBER_OFF);
        circle(300, 99, 108);
    } else {
        fill(AMBER_ON);
        circle(300, 99, 108);
    };

    //ROW ONE: FIVE HOURS == 1 LAMP
    for (let i = 0; i < fhr; i++) {
        fill(RED_ON);
        if(i == 0){
            rect(XSET[i], Y1, LW, LH, CR, 0, 0, CR);
        } else if(i==3) {
            rect(XSET[i], Y1, LW, LH, 0, CR, CR, 0);
        } else {
            rect(XSET[i], Y1, LW, LH);
        };
    };

    //ROW TWO: ONE HOUR == 1 LAMP
    for (let i = 0; i < (hr % 5); i++) {
        fill(RED_ON);
        if(i==0){
            rect(XSET[i], Y2, LW, LH, CR, 0, 0, CR);
        } else if(i==3) {
            rect(XSET[i], Y2, LW, LH, 0, CR, CR, 0);
        }else {
            rect(XSET[i], Y2, LW, LH);
        };
    };

    //ROW THREE: FIVE MINUTES == 1 LAMP
    for (let i = 0; i < fmin; i++) {
        fill(AMBER_ON);
        if(i == 0){
            rect(XSETMIN[i], Y3, 22, 58, CR, 0, 0, CR);
        } else if(i==10) {
            rect(XSETMIN[i], Y3, 22, 58, 0, CR, CR, 0);
        } else if(i == 2 || i == 5 || i == 8) {
            fill(RED_ON);
            rect(XSETMIN[i], Y3, 22, 58);
        } else {
            rect(XSETMIN[i], Y3, 22, 58);
        };
    };

    //ROW FOUR: ONE MINUTE == 1 LAMP
    for (let i = 0; i < (mins % 5); i++) {
        fill(AMBER_ON);
        if(i==0){
            rect(XSET[i], Y4, LW, LH, CR, 0, 0, CR);
        } else if(i==3) {
            rect(XSET[i], Y4, LW, LH, 0, CR, CR, 0);
        }else {
            rect(XSET[i], Y4, LW, LH);
        };
    };
};
