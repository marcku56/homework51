import type {PropsWithChildren} from "react";

interface Props extends PropsWithChildren {
    ball: number;
}

const BallNumber = (props: Props) => {
    return (
        <div className='BallNumber'>
            <h1 className='number'>{props.ball}</h1>
        </div>
    )
}

export default BallNumber