import { useState, useEffect } from 'react'
import { Clock } from 'lucide-react'
import { formatDistanceToNow, differenceInDays, differenceInHours, differenceInMinutes } from 'date-fns'

export default function Countdown({ targetDate, eventName }) {
    const [timeLeft, setTimeLeft] = useState(null)

    useEffect(() => {
        if (!targetDate) return

        const calculateTimeLeft = () => {
            const now = new Date()
            const target = new Date(targetDate)
            const difference = target - now

            if (difference > 0) {
                const days = Math.floor(difference / (1000 * 60 * 60 * 24))
                const hours = Math.floor((difference / (1000 * 60 * 60)) % 24)
                const minutes = Math.floor((difference / 1000 / 60) % 60)
                const seconds = Math.floor((difference / 1000) % 60)

                setTimeLeft({ days, hours, minutes, seconds })
            } else {
                setTimeLeft(null)
            }
        }

        calculateTimeLeft()
        const timer = setInterval(calculateTimeLeft, 1000)

        return () => clearInterval(timer)
    }, [targetDate])

    if (!targetDate || !timeLeft) return null

    return (
        <div className="bg-gradient-to-r from-wedding-rose-500 to-wedding-purple-500 rounded-xl p-6 text-white">
            <div className="flex items-center mb-4">
                <Clock className="w-6 h-6 mr-2" />
                <h3 className="text-lg font-semibold">Countdown to {eventName}</h3>
            </div>
            <div className="grid grid-cols-4 gap-4">
                <div className="text-center">
                    <div className="text-3xl font-bold">{timeLeft.days}</div>
                    <div className="text-sm opacity-90">Days</div>
                </div>
                <div className="text-center">
                    <div className="text-3xl font-bold">{timeLeft.hours}</div>
                    <div className="text-sm opacity-90">Hours</div>
                </div>
                <div className="text-center">
                    <div className="text-3xl font-bold">{timeLeft.minutes}</div>
                    <div className="text-sm opacity-90">Minutes</div>
                </div>
                <div className="text-center">
                    <div className="text-3xl font-bold">{timeLeft.seconds}</div>
                    <div className="text-sm opacity-90">Seconds</div>
                </div>
            </div>
        </div>
    )
}
