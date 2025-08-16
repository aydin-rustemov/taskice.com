import React from 'react';
import { UseFormRegister, FieldValues, Path } from 'react-hook-form';

interface Props<T extends FieldValues> {
  id: string;
  type: string;
  placeholder: string;
  text: string;
  name: Path<T>;
  register: UseFormRegister<T>;
  error?: string; 
}

const CustomInput = <T extends FieldValues>({ register, name, error, ...rest }: Props<T>) => {
  return (
    <div className='mb-4'>
      <label htmlFor={rest.id} className='block mb-2 text-sm font-medium text-gray-900 dark:text-white'>{rest.text}</label>
      <input
        {...rest}
        {...register(name)} 
        className='border border-l-4 border-l-blue-700 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 ...'
      />
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  )
}

export default CustomInput;