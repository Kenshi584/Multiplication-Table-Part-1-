/*
File: script.js
GUI Assignment: We are assigned to created a multiplcation table using HTML, CSS, JavaScript, and JQuery. This file contains the procedure of the website and how the table is created and taking in user inputs. As well as having JQuery plugins to add new features.
Derek Garcia, UMass Lowell Computer Science, Derek_GarciaRodriguez@student.uml.edu
Copyright (c) 2026 by Derek. All rights reserved. May be freely copied or excerpted for educational purposes with credit to the author.
updated by DG on June 15, 2026 at 12:21 AM*/

/*JQuery: Error Rule setup*/
$("#Table").validate({
    rules: {
        min_col: {
            required: true,
            range: [-50, 50]
        },
        max_col: {
            required: true,
            range: [-50, 50]
        },
        min_row: {
            required: true,
            range: [-50, 50]
        },
        max_row: {
            required: true,
            range: [-50, 50]
        }
    },

    messages: {
        min_col: {
            required: "Please enter a minimum column value",
            range: "Value must be between -50 and 50"
        },
        max_col: {
            required: "Please enter a maximum column value",
            range: "Value must be between -50 and 50"
        },
        min_row: {
            required: "Please enter a minimum row value",
            range: "Value must be between -50 and 50"
        },
        max_row: {
            required: "Please enter a maximum row value",
            range: "Value must be between -50 and 50"
        }
    }
});



const form = document.getElementById("Table");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!$("#Table").valid()) {
        return;
    }
    
    const error = document.getElementById("error");
    error.textContent = "";
    /*Grab raw inputs*/
    const min_col_r = document.getElementById("min_col").value;
    const max_col_r = document.getElementById("max_col").value;
    const min_row_r = document.getElementById("min_row").value;
    const max_row_r = document.getElementById("max_row").value;
    
    /*Checks for empty inputs
    if (min_col_r === "" || min_row_r === ""|| max_row_r === "" || max_col_r === "") {
        const error = document.getElementById("error");
        error.textContent = "There needs to be a given input in order to generate table.";
        return;
    }*/

    /*Converts the string into numbers*/
    const min_col = Number(min_col_r);
    const max_col = Number(max_col_r);
    const min_row = Number(min_row_r);
    const max_row = Number(max_row_r);
    


    /*Check to see if the Number are correctly input in console*/
    console.log(min_col);
    console.log(max_col);
    console.log(min_row);
    console.log(max_row);
    console.log("Form submitted");

    
    /*Checks range of -50 to 50 and sends error if exceeds
    if (min_col > max_col) {
        const error = document.getElementById("error");
        error.textContent = "Minimum Column value can not be greater than the Maximum Column.";
        return;
    }

    if (min_row > max_row) {
        const error = document.getElementById("error");
        error.textContent = "Minimum Row value can not be greater than the Maximum Row.";
        return;
    }

    if (min_col < -50) {
        const error = document.getElementById("error");
        error.textContent = "Minimum Column value can not exceed -50.";
        return;
    }

    if (min_row < -50) {
        const error = document.getElementById("error");
        error.textContent = "Minimum Row value can not exceed -50.";
        return;
    }

    if (max_col > 50) {
        const error = document.getElementById("error");
        error.textContent = "Max Column value can not exceed 50.";
        return;
    }

    if (max_row > 50) {
        const error = document.getElementById("error");
        error.textContent = "Max Row value can not exceed 50.";
        return;
    }*/

    const tableContainer = document.getElementById("table_con");

    /*Muplication table*/
    let tableHTML = "<table>";

    tableHTML += "<tr>";
    tableHTML += "<th></th>";
    /*Loops to create columns*/
    for(c_min = min_col; c_min <= max_col; c_min++){
        tableHTML += "<th>" + c_min + "</th>";
    }
    tableHTML += "</tr>";

    /*Loops to create rows*/
    for(r_min = min_row; r_min <= max_row; r_min++){
        tableHTML += "<tr>";
        tableHTML += "<th>" + r_min + "</th>";

        /*inner rows*/
        for(c_min = min_col; c_min <= max_col; c_min++){
        tableHTML += "<td>" + r_min * c_min + "</td>";
    }

        tableHTML += "</tr>"
    }

    tableHTML += "</table>";
    tableContainer.innerHTML = tableHTML;
});