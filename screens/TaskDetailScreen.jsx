import TaskDetail from '../components/TaskDetail';

export default function TaskDetailScreen({route}) {
    const { id } = route ;
    return (
        <>
            <TaskDetail id={id} />
        </>
    )
}