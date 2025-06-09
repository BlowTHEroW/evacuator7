import React from "react";
import {Button} from "@/components/ui/button";
import {Phone} from "lucide-react";
import {motion} from "framer-motion";

export default function PageHeader({ title, subtitle }) {
    return (
        <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-r from-orange-500 to-yellow-400 text-white py-12 px-6 text-center"
        >
            <h1 className="text-3xl font-bold mb-2">{title}</h1>
            <p className="text-lg">{subtitle}</p>
            <Button className="mt-6 bg-white text-orange-500 font-bold px-6 py-3 rounded-full text-lg"
                    onClick={() => window.location.href = "tel:+375291184848"}>
                <Phone /><Phone /><Phone /> Срочный вызов
            </Button>
        </motion.section>
    );
}