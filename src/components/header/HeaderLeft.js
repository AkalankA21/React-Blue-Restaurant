import { Button, Design } from '../../components';

function HeaderLeft({ servicesRef }) {
	return (
		<div className="left">
			<Design />
			<div className="left-content">
				<h2>BUY $100, GET $30</h2>
				<p>
					Buy $100 in True Food Kitchen gift cards, and get a $30 bonus for yourself. Treat them all season long… and treat yourself too.
				</p>
				<Button
					text1="Order"
					text2="Now"
					onClick={() => alert('You clicked button')}
				/>
				<div
					className="scroll-down"
					onClick={() => servicesRef.current.scrollIntoView()}
				>
					<span>Go Down</span>
				</div>
			</div>
		</div>
	);
}

export default HeaderLeft;
