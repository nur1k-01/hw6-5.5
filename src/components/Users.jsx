import React, { useEffect } from 'react';
import useGetUsers from '../store/useGetUsers';
import {Link} from 'react-router-dom'

export const Users = () => {
    const { users, isLoading, getUsers } = useGetUsers();

    useEffect(() => {
        getUsers();
    }, []);

    if(isLoading){
        return <div class="spinner"></div>
    }

    return (
        <div>
            <ul>
                {users?.map((item) => {
                    return <Link to={`/detail/${item?.id}`} style={{
                        display: 'block',
                        marginBottom: '20px'
                    }}>{item?.id} - {item?.name}</Link>
                })}
            </ul>
        </div>
    )

}
