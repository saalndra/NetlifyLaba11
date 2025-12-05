import React from 'react';

function Home() {
  return (
    <div className="card bg-base-100 shadow-xl max-w-3xl mx-auto">
      <div className="card-body">
        <h1 className="card-title text-4xl mb-4">Лабораторна робота №11</h1>
        <h2 className="text-2xl font-semibold mb-4">Тема: Робота з DaisyUI</h2>
        <div className="divider"></div>
        <div className="space-y-4">
          <div className="alert alert-info">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <span>Мета: Навчитися використовувати DaisyUI для стилізації React додатків.</span>
          </div>
          <p className="text-lg">
            Для перегляду світлофорів використовуйте меню навігації вгорі.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;