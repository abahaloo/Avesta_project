'use client';
import { useForm } from 'react-hook-form';

export default function ProductForm({ onSubmit }) {
  const { register, handleSubmit } = useForm();
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('title')} />
      <input {...register('slug')} />
      <button type='submit'>Save</button>
    </form>
  );
}
