// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import mermaid from 'astro-mermaid';

// https://astro.build/config
export default defineConfig({
	integrations: [
		// Mermaid MUST come before Starlight to transform code blocks first
		mermaid(),
		starlight({
			title: 'Antifragile Visual',
			description: 'Visual learning companion for "Antifragile: Things That Gain from Disorder" by Nassim Nicholas Taleb',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/withastro/starlight' }],
			customCss: ['./src/styles/custom.css'],
			sidebar: [
				{ label: 'Book Overview', slug: 'overview' },
				{
					label: 'Book I: The Antifragile',
					collapsed: true,
					items: [
						{ label: '1. Between Damocles and Hydra', slug: 'chapters/01-damocles-hydra/overview' },
						{ label: '2. Overcompensation', slug: 'chapters/02-overcompensation/overview' },
						{ label: '3. Cat and Washing Machine', slug: 'chapters/03-cat-washing-machine/overview' },
						{ label: '4. What Kills Me...', slug: 'chapters/04-kills-me-others-stronger/overview' },
					],
				},
				{
					label: 'Book II: Modernity',
					collapsed: true,
					items: [
						{ label: '5. The Souk and Office', slug: 'chapters/05-souk-office/overview' },
						{ label: '6. Tell Them I Love Randomness', slug: 'chapters/06-randomness/overview' },
						{ label: '7. Naive Intervention', slug: 'chapters/07-naive-intervention/overview' },
						{ label: '8. Prediction as Child of Modernity', slug: 'chapters/08-prediction/overview' },
					],
				},
				{
					label: 'Book III: Nonpredictive View',
					collapsed: true,
					items: [
						{ label: '9. Fat Tony and Fragilistas', slug: 'chapters/09-fat-tony/overview' },
						{ label: '10. Seneca\'s Upside and Downside', slug: 'chapters/10-seneca/overview' },
						{ label: '11. Never Marry the Rock Star', slug: 'chapters/11-rock-star/overview' },
					],
				},
				{
					label: 'Book IV: Optionality',
					collapsed: true,
					items: [
						{ label: '12. Thales\' Sweet Grapes', slug: 'chapters/12-thales-grapes/overview' },
						{ label: '13. Lecturing Birds How to Fly', slug: 'chapters/13-lecturing-birds/overview' },
						{ label: '14. Two Things That Are Not the Same', slug: 'chapters/14-same-thing/overview' },
						{ label: '15. History Written by Losers', slug: 'chapters/15-history-losers/overview' },
						{ label: '16. Lesson in Disorder', slug: 'chapters/16-lesson-disorder/overview' },
						{ label: '17. Fat Tony Debates Socrates', slug: 'chapters/17-fat-tony-socrates/overview' },
					],
				},
				{
					label: 'Book V: The Nonlinear',
					collapsed: true,
					items: [
						{ label: '18. On the Difference Between a Large Stone...', slug: 'chapters/18-large-stone/overview' },
						{ label: '19. The Philosopher\'s Stone', slug: 'chapters/19-philosophers-stone/overview' },
					],
				},
				{
					label: 'Book VI: Via Negativa',
					collapsed: true,
					items: [
						{ label: '20. Time and Fragility', slug: 'chapters/20-time-fragility/overview' },
						{ label: '21. Medicine, Convexity, and Opacity', slug: 'chapters/21-medicine-convexity/overview' },
						{ label: '22. To Live Long...', slug: 'chapters/22-live-long/overview' },
					],
				},
				{
					label: 'Book VII: Ethics',
					collapsed: true,
					items: [
						{ label: '23. Skin in the Game', slug: 'chapters/23-skin-in-game/overview' },
						{ label: '24. Ethics of a Profession', slug: 'chapters/24-ethics-profession/overview' },
						{ label: '25. Conclusion', slug: 'chapters/25-conclusion/overview' },
					],
				},
				{
					label: 'Core Concepts',
					collapsed: false,
					items: [
						{ label: 'Antifragility', slug: 'concepts/antifragility' },
						{ label: 'The Triad', slug: 'concepts/the-triad' },
						{ label: 'Barbell Strategy', slug: 'concepts/barbell-strategy' },
						{ label: 'Via Negativa', slug: 'concepts/via-negativa' },
						{ label: 'Skin in the Game', slug: 'concepts/skin-in-game' },
						{ label: 'Optionality', slug: 'concepts/optionality' },
						{ label: 'Lindy Effect', slug: 'concepts/lindy-effect' },
						{ label: 'Iatrogenics', slug: 'concepts/iatrogenics' },
					],
				},
				{
					label: 'Learning Paths',
					collapsed: false,
					items: [
						{ label: 'Introduction to Antifragility', slug: 'paths/antifragility-intro' },
						{ label: 'Practical Wisdom', slug: 'paths/practical-wisdom' },
						{ label: 'Ethics & Application', slug: 'paths/ethics-application' },
					],
				},
			],
		}),
	],
});
