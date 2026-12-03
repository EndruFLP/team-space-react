import { Link, useParams } from 'react-router-dom';
import type { Employee } from '../../types/employee';
import styles from './EmployeeProfile.module.css';
import Spinner from '../../components/Spinner';

interface EmployeeProfileProps {
	employees: Employee[];
	loading: boolean;
	error: string | null;
}

interface Team {
	id: string;
	name: string;
	memberIds: number[];
}

function readTeams() {
	const stored = localStorage.getItem('teams');

	if (!stored) {
		return [];
	}

	try {
		const parsed = JSON.parse(stored) as Team[];
		return parsed.map((team) => ({ ...team, memberIds: team.memberIds ?? [] }));
	} catch {
		return [];
	}
}

function EmployeeProfile({ employees, loading, error }: EmployeeProfileProps) {
	const { employeeId } = useParams();
	const employee = employees.find((item) => item.id === Number(employeeId));

	if (loading) {
		return <Spinner />;
	}
	if (error) {
		return <p>{error}</p>;
	}
	if (!employee) {
		return <p>Employee not found.</p>;
	}

	const teams = readTeams().filter((team) => team.memberIds.includes(employee.id));

	return (
		<section className={styles.profile}>
			<Link className={styles.back} to="/employees">
				{`Back to Employees`}
			</Link>
			<div className={styles.card}>
				<div className={styles.heading}>
					<img
						className={styles.avatar}
						src={`https://i.pravatar.cc/150?u=${employee.id}`}
						alt={`${employee.firstName} ${employee.lastName}`}
					/>
					<div>
						<h2 className={styles.name}>
							{employee.firstName} {employee.lastName}
						</h2>
						<p className={styles.role}>{employee.company.title}</p>
						<p className={styles.department}>{employee.company.department}</p>
					</div>
				</div>
				<div className={styles.details}>
					<p className={styles.email}>{employee.email}</p>
					<p className={styles.phone}>{employee.phone}</p>
				</div>
				<h3 className={styles.teamsTitle}>Teams</h3>
				{teams.length === 0 ? (
					<p className={styles.teamsEmpty}>Not in a team yet.</p>
				) : (
					<ul className={styles.teams}>
						{teams.map((team) => (
							<li key={team.id} className={styles.team}>
								{team.name}
							</li>
						))}
					</ul>
				)}
			</div>
		</section>
	);
}

export default EmployeeProfile;
