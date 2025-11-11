import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { H1, Muted, P } from '@/components/ui/typography';
import viteLogo from '/vite.svg';
import reactLogo from './assets/react.svg';

function App() {
    const [count, setCount] = useState(0);

    return (
        <div className="flex h-screen flex-col items-center justify-center gap-2">
            <div className="flex justify-center">
                <a href="https://vite.dev" target="_blank" rel="noopener">
                    <img
                        src={viteLogo}
                        className="h-24 p-6 transition-['filter'] duration-300 will-change-['filter'] hover:drop-shadow-[0_0_2em_#646cffaa]"
                        alt="Vite logo"
                    />
                </a>
                <a href="https://react.dev" target="_blank" rel="noopener">
                    <img
                        src={reactLogo}
                        className="h-24 p-6 transition-['filter'] duration-300 will-change-['filter'] hover:drop-shadow-[0_0_2em_#61dafbaa]"
                        alt="React logo"
                    />
                </a>
            </div>
            <H1>Vite + React</H1>
            <div className="mt-4 flex flex-col items-center gap-2">
                <Button onClick={() => setCount((count) => count + 1)}>count is {count}</Button>
                <P>
                    Edit <code>src/App.tsx</code> and save to test HMR
                </P>
            </div>
            <Muted>Click on the Vite and React logos to learn more</Muted>
        </div>
    );
}

export default App;
