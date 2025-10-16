import { useLoaderData, useNavigation } from 'react-router-dom';
import Loader from '../../Componets/Loader';
const HomePage = () => {
    const { message, data } = useLoaderData();
    console.log(data);
    const navigation = useNavigation();
    const isLoading = navigation.state === 'loading';
    return (
        <div>
            {isLoading && <Loader />}
            <h1>Home Page</h1>
            <p>This is the home page of the application.</p>
            {message}
        </div>
    )
}

export default HomePage