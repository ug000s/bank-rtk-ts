import { memo } from "react";

interface BankProps {
    info: string;
}

const Bank = ({ info }: BankProps) => {
    console.log(`Rendering Bank component with info: ${info}`)

    return (
        <h1 className={"text-8xl font-bold text-[gold]"}>Iron bank of {info}</h1>
    );
};

export default memo(Bank);