<template>
	<AboutBase title="skills-frontend">
		<div class="w-full flex justify-start items-start p-6">
			<div class="flex flex-col gap-6 w-full">
				<!-- Header Section -->
				<div class="mb-4">
					<h2 class="text-2xl text-orange font-bold mb-2">Frontend Development</h2>
					<p class="text-gray-400">Building responsive, performant, and beautiful user interfaces</p>
				</div>

				<!-- Main Skills Grid -->
				<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
					<!-- Vue.js & Nuxt -->
					<div class="border border-line rounded-lg p-4 hover:border-green-light transition-all duration-300 hover:shadow-lg hover:shadow-green-light/10">
						<div class="flex items-center gap-3 mb-3">
							<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg" 
								alt="Vue.js" class="w-8 h-8" />
							<div>
								<h3 class="text-white font-semibold">Vue.js / Nuxt.js</h3>
								<span class="text-xs text-green-light">Expert</span>
							</div>
						</div>
						<div class="w-full bg-gray-700 rounded-full h-2 mb-2">
							<div class="bg-green-light h-2 rounded-full" style="width: 95%"></div>
						</div>
						<p class="text-sm text-gray-400">5+ years • 20+ projects</p>
					</div>

					<!-- React -->
					<div class="border border-line rounded-lg p-4 hover:border-blue-dark transition-all duration-300 hover:shadow-lg hover:shadow-blue-dark/10">
						<div class="flex items-center gap-3 mb-3">
							<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" 
								alt="React" class="w-8 h-8" />
							<div>
								<h3 class="text-white font-semibold">React</h3>
								<span class="text-xs text-blue-dark">Advanced</span>
							</div>
						</div>
						<div class="w-full bg-gray-700 rounded-full h-2 mb-2">
							<div class="bg-blue-dark h-2 rounded-full" style="width: 80%"></div>
						</div>
						<p class="text-sm text-gray-400">3+ years • 10+ projects</p>
					</div>

					<!-- TypeScript -->
					<div class="border border-line rounded-lg p-4 hover:border-purple transition-all duration-300 hover:shadow-lg hover:shadow-purple/10">
						<div class="flex items-center gap-3 mb-3">
							<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" 
								alt="TypeScript" class="w-8 h-8" />
							<div>
								<h3 class="text-white font-semibold">TypeScript</h3>
								<span class="text-xs text-purple">Expert</span>
							</div>
						</div>
						<div class="w-full bg-gray-700 rounded-full h-2 mb-2">
							<div class="bg-purple h-2 rounded-full" style="width: 90%"></div>
						</div>
						<p class="text-sm text-gray-400">4+ years • Daily use</p>
					</div>

					<!-- TailwindCSS -->
					<div class="border border-line rounded-lg p-4 hover:border-orange transition-all duration-300 hover:shadow-lg hover:shadow-orange/10">
						<div class="flex items-center gap-3 mb-3">
							<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" 
								alt="TailwindCSS" class="w-8 h-8" />
							<div>
								<h3 class="text-white font-semibold">TailwindCSS</h3>
								<span class="text-xs text-orange">Expert</span>
							</div>
						</div>
						<div class="w-full bg-gray-700 rounded-full h-2 mb-2">
							<div class="bg-orange h-2 rounded-full" style="width: 95%"></div>
						</div>
						<p class="text-sm text-gray-400">3+ years • This portfolio</p>
					</div>

					<!-- JavaScript -->
					<div class="border border-line rounded-lg p-4 hover:border-yellow-500 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-500/10">
						<div class="flex items-center gap-3 mb-3">
							<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" 
								alt="JavaScript" class="w-8 h-8" />
							<div>
								<h3 class="text-white font-semibold">JavaScript ES6+</h3>
								<span class="text-xs text-yellow-500">Expert</span>
							</div>
						</div>
						<div class="w-full bg-gray-700 rounded-full h-2 mb-2">
							<div class="bg-yellow-500 h-2 rounded-full" style="width: 95%"></div>
						</div>
						<p class="text-sm text-gray-400">6+ years • Core expertise</p>
					</div>

					<!-- HTML/CSS -->
					<div class="border border-line rounded-lg p-4 hover:border-red-500 transition-all duration-300 hover:shadow-lg hover:shadow-red-500/10">
						<div class="flex items-center gap-3 mb-3">
							<div class="flex">
								<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" 
									alt="HTML5" class="w-6 h-6" />
								<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" 
									alt="CSS3" class="w-6 h-6" />
							</div>
							<div>
								<h3 class="text-white font-semibold">HTML5 / CSS3</h3>
								<span class="text-xs text-red-500">Expert</span>
							</div>
						</div>
						<div class="w-full bg-gray-700 rounded-full h-2 mb-2">
							<div class="bg-red-500 h-2 rounded-full" style="width: 100%"></div>
						</div>
						<p class="text-sm text-gray-400">7+ years • Semantic & responsive</p>
					</div>
				</div>

				<!-- Additional Tools Section -->
				<div class="border-t border-line pt-6 mt-4">
					<h3 class="text-lg text-purple mb-4">Build Tools & Frameworks</h3>
					<div class="flex flex-wrap gap-3">
						<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-green-light transition-colors">
							Webpack
						</span>
						<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-green-light transition-colors">
							Vite
						</span>
						<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-green-light transition-colors">
							Next.js
						</span>
						<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-green-light transition-colors">
							Gatsby
						</span>
						<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-green-light transition-colors">
							Bootstrap
						</span>
						<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-green-light transition-colors">
							Material UI
						</span>
						<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-green-light transition-colors">
							Sass/SCSS
						</span>
						<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-green-light transition-colors">
							Styled Components
						</span>
					</div>
				</div>

				<!-- Featured Projects -->
				<div class="border-t border-line pt-6">
					<h3 class="text-lg text-orange mb-4">Featured Frontend Projects</h3>
					<div class="space-y-3">
						<div class="flex items-center justify-between p-3 bg-line/10 rounded-lg hover:bg-line/20 transition-colors">
							<div>
								<h4 class="text-white font-medium">EdoMatch Platform UI</h4>
								<p class="text-sm text-gray-400">Vue.js, Nuxt.js, TailwindCSS • 100,000+ users</p>
							</div>
							<i class="ri-arrow-right-line text-green-light"></i>
						</div>
						<div class="flex items-center justify-between p-3 bg-line/10 rounded-lg hover:bg-line/20 transition-colors">
							<div>
								<h4 class="text-white font-medium">Makifaa Marketplace</h4>
								<p class="text-sm text-gray-400">Vue.js, Responsive Design • Image gallery system</p>
							</div>
							<i class="ri-arrow-right-line text-green-light"></i>
						</div>
						<div class="flex items-center justify-between p-3 bg-line/10 rounded-lg hover:bg-line/20 transition-colors">
							<div>
								<h4 class="text-white font-medium">40+ No-Code Sites</h4>
								<p class="text-sm text-gray-400">Webflow, WordPress • Rapid prototyping</p>
							</div>
							<i class="ri-arrow-right-line text-green-light"></i>
						</div>
					</div>
				</div>
			</div>
		</div>
	</AboutBase>
</template>

<script setup>
</script>