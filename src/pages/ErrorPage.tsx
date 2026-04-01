
import { isRouteErrorResponse, useRouteError } from 'react-router-dom'
import {Text } from '@chakra-ui/react'
const ErrorPage = () => {
    const error = useRouteError()
    return (
        <>
            <h1>Oops!</h1>
            <Text>{isRouteErrorResponse(error) ? "This page is not found" : "Unknown error"}</Text>
        </>
    )
}

export default ErrorPage