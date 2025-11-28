import './Become.css';
import mobile from '../../images/mobile.png';
import { Element } from '../../components';
import { elementContent } from '../element/ElementData';
import { forwardRef } from 'react';

const Become = forwardRef(({ button, design, circles }, ref) => {
	return (
		<div className="become-bg">
			{design}
			<div className="wrapper">
				<div className="become" id="become" ref={ref}>
					<h2>chef crafted. ingredient obsessed</h2>
					<div className="become-content">
						<div className="become-text">
							<p>
								We believe in the power of whole, real food. We partner with each of our growers, ranchers and producers so that every ingredient meets our TRUE standards.
							</p>
							<p>That means better food for you, your family, and the planet.</p>
							{button}
						</div>
						<div className="become-design">
							{circles}
							<div className="become-box">
								<img src={mobile} alt="mobile" />
								{elementContent?.slice(0, 4).map((item, index) => (
									<Element key={index} text={item.text} style={item.style} />
								))}
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
});

export default Become;
