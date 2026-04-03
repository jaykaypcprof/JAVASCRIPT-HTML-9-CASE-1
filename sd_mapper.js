"use strict";

/*
   New Perspectives on HTML5 and CSS3, 7th Edition
   Tutorial 9
   Case Problem 1

   Planisphere Script
   Author: JAAFAR
   Date: 03/31/2026  

*/

    // Current date and time
    var thisTime = new Date();

    // Display timestamp
    var timeStr = thisTime.toLocaleString();
    document.getElementById("timestamp").innerHTML = timeStr;

    //  Extract hour and month
    var thisHour = thisTime.getHours();
    var thisMonth = thisTime.getMonth();
    var mapNum = (thisMonth*2+thisHour) % 24;

    // Create sky map image inside the black circle
    var imgStr = "<img src='sd_sky" + mapNum + ".png'  />";

    //Insert the image into the planisphere element
    document.getElementById("planisphere").insertAdjacentHTML('afterbegin', imgStr);

