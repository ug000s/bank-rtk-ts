import { memo } from "react";

interface BankProps {
    index: number,
    info: (index: number) => { name: string };
}

const Bank = ({ info, index }: BankProps) => {
    console.log(`Rendering Bank component with info: ${info(index).name}`)

    return (
        <h1 className={"text-8xl font-bold text-[gold]"}>Iron bank of {info(index).name}</h1>
    );
};
// сравнение по ссылке , поэтому у объектов разные ссылки в отличии от простых типов (string, number, boolean)
export default memo(Bank);