import { useState, useEffect } from 'react';

interface DecryptedTextProps {
    text: string;
    className?: string;
    speed?: number;
}

const CHARS = 'ABCDEF0123456789!@#$%^&*()_+<>?:{}|';

export default function DecryptedText({ text, className = '', speed = 30 }: DecryptedTextProps) {
    const [displayedText, setDisplayedText] = useState('');
    const [isAnimating, setIsAnimating] = useState(true);

    useEffect(() => {
        let iteration = 0;
        let interval: any = null;

        interval = setInterval(() => {
            setDisplayedText(() => {
                return text
                    .split('')
                    .map((_, index) => {
                        if (index < iteration) {
                            return text[index];
                        }
                        return CHARS[Math.floor(Math.random() * CHARS.length)];
                    })
                    .join('');
            });

            if (iteration >= text.length) {
                clearInterval(interval);
                setIsAnimating(false);
            }

            iteration += 1 / 3;
        }, speed);

        return () => clearInterval(interval);
    }, [text, speed]);

    return (
        <span className={`${className} ${isAnimating ? 'font-mono' : ''}`}>
            {displayedText}
        </span>
    );
}
