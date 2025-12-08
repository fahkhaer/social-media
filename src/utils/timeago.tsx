import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
dayjs.extend(relativeTime);

function TimeAgo({ date }: { date?: string }) {
  if (!date) return null;

  return (
    <span className='text-sm-regular text-neutral-400'>
      {dayjs(date).fromNow()}
    </span>
  );
}

export default TimeAgo;
