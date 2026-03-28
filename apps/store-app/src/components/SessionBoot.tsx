'use client';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { fetchSession } from '../redux/store';

export default function SessionBoot() {
  const dispatch: any = useDispatch();
  useEffect(() => {
    dispatch(fetchSession()).catch(() => null);
  }, [dispatch]);
  return null;
}
