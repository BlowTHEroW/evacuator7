import React, { useState } from "react";

export default function Footer() {

    return(
        <footer className="bg-gray-800 text-white py-8 text-center">
            <p>© {new Date().getFullYear()} SpasMinsk. Все права защищены.</p>
        </footer>
    );
}