import { Link } from "react-router"

interface Props {
    subTitle?: string
}

export const CustomLogo = ({ subTitle = 'shop' }: Props) => {
    return (
        <Link to='/' className="flex items-center whitespace-nowrap">
            <span className=" font-montserrat font-bold text-xl m-0 whitespace-nowrap">
                Teslo /
            </span>
            <p className=" font-montserrat text-muted-foreground m-1 whitespace-nowrap">
                {subTitle}
            </p>
        </Link>
    )
}
