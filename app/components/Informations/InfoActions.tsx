'use client';

import { FaHandHoldingMedical, FaPills } from "react-icons/fa";
import PillButton from "../InfoButton/PillButom";
import React from "react";
import { FaLocationDot } from "react-icons/fa6";
import { LuCalendarClock } from "react-icons/lu";

const InfoActions = () => {
    const [open, setOpen] = React.useState(false);
    return (
        <div style={{ display: 'flex', gap: 20, marginBottom: 20, marginTop: 20, justifyContent: 'center' }}>
            <PillButton 
                info="Manipulação" 
                onClick={() => setOpen(!open)}
                icon={<FaPills/>}
            />

            <PillButton 
                info="Loja Física" 
                onClick={() => setOpen(!open)}
                icon={<FaLocationDot/>}
            />

            <PillButton 
                info="Farmaceutico" 
                onClick={() => setOpen(!open)}
                icon={<FaHandHoldingMedical/>}
            />

            <PillButton 
                info="Horários" 
                onClick={() => setOpen(!open)}
                icon={<LuCalendarClock/>}
            />
        </div>
    );
}

export default InfoActions;