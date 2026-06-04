import { memo } from "react";

interface BankProps {
    info: {
        current: { name: string }
    };
}

const Bank = ({ info }: BankProps) => {
    console.log(`Rendering Bank component with info: ${info.current.name}`)

    return (
        <h1 className={"text-8xl font-bold text-[gold]"}>Iron bank of {info.current.name}</h1>
    );
};
// сравнение по ссылке , поэтому у объектов разные ссылки в отличии от простых типов (string, number, boolean)
export default memo(Bank);