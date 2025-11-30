import RainbowButton from '@/components/RainbowButton';

export default function Home() {
  const handleClick = () => {
    console.log('Buy Now clicked!');
    alert('Thank you for your purchase!');
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="flex flex-col items-center gap-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Rainbow Button Demo
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
          Click the button below to see the animated rainbow border in action!
        </p>
        <RainbowButton onClick={handleClick} />
      </div>
    </main>
  );
}
