import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import useGetDetail from '../store/useGetDetail';

export const Detail = () => {
    const { id } = useParams();
    const { detail, isLoading, getDetail } = useGetDetail();
    const navigate = useNavigate();
    useEffect(() => {
        getDetail(id);
    }, [id]);

    if (isLoading) {
        return <div className="spinner"></div>;
    }

    return (
        <div>
            <h2>{detail.name}</h2>
            <p>Email: {detail.email}</p>
            <p>Phone: {detail.phone}</p>
            <p>Website: {detail.website}</p>
            <button onClick={() => {
                navigate('/');
            }}>go back</button> 
        </div>
    );
};
