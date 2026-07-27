'use client';
import { useForm } from 'react-hook-form';

export default function EditProductForm({ product, onSubmit }) {
  const { register, handleSubmit } = useForm({ defaultValues: product });
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('title')} />
      <input {...register('slug')} />
      <button type='submit'>Update</button>
    </form>
  );
}
