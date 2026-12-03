import { useNavigate } from 'react-router-dom';
import styles from './Dashboard.module.css';
import Spinner from '../../components/Spinner';
import type { Employee } from '../../types/employee';

interface DashboardProps {
	employees: Employee[];
	loading: boolean;
	onDepartmentChange: (department: string) => void;
}

function readTeamCount() {
	const stored = localStorage.getItem('teams');
	if (!stored) {
		return 0;
	}

	try {
		const parsed = JSON.parse(stored) as unknown;
		return Array.isArray(parsed) ? parsed.length : 0;
	} catch {
		return 0;
	}
}

function Dashboard({ employees, loading, onDepartmentChange }: DashboardProps) {
	const departmentNames = [...new Set(employees.map((employee) => employee.company.department))].sort();
	const navigate = useNavigate();

	function openDepartment(name: string) {
		onDepartmentChange(name);
		navigate('/employees');
	}

	if (loading) {
		return <Spinner />;
	}

	return (
		<section>
			<h2 className={styles.title}>Dashboard</h2>
			<div className={styles.stats}>
				<article className={styles.stat}>
					<span className={styles.value}>{employees.length}</span>
					<span className={styles.label}>Employees</span>
				</article>
				<article className={styles.stat}>
					<span className={styles.value}>{departmentNames.length}</span>
					<span className={styles.label}>Departments</span>
				</article>
				<article className={styles.stat}>
					<span className={styles.value}>{readTeamCount()}</span>
					<span className={styles.label}>Teams</span>
				</article>
			</div>
			<ul className={styles.departments}>
				{departmentNames.map((name) => {
					const count = employees.filter((employee) => employee.company.department === name).length;

					return (
						<li key={name}>
							<button className={styles.department} type="button" onClick={() => openDepartment(name)}>
								<span>{name}</span>
								<span className={styles.count}>{count}</span>
							</button>
						</li>
					);
				})}
			</ul>
		</section>
	);
}

export default Dashboard;
