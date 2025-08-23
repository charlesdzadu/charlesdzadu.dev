<template>
	<div class="w-full flex justify-start items-start p-6">
		<div class="flex flex-col gap-6 w-full">
			<!-- Header Section -->
			<div class="mb-4">
				<h2 class="text-2xl text-purple font-bold mb-2">Certificates & Achievements</h2>
				<p class="text-gray-400">Professional certifications and recognition</p>
			</div>

			<!-- OpenClassrooms Certification -->
			<div class="border border-line rounded-lg overflow-hidden hover:border-purple transition-all duration-300 hover:shadow-xl hover:shadow-purple/20">
				<div class="bg-gradient-to-r from-purple/20 to-orange/20 p-6">
					<div class="flex items-start justify-between">
						<div>
							<div class="flex items-center gap-3 mb-3">
								<div class="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
									<img src="https://upload.wikimedia.org/wikipedia/fr/0/0d/Logo_OpenClassrooms.png" 
										alt="OpenClassrooms" class="w-10 h-10 object-contain" />
								</div>
								<div>
									<h3 class="text-xl text-white font-bold">Bachelor's Degree</h3>
									<p class="text-purple">Computer Science</p>
								</div>
							</div>
							<div class="flex items-center gap-4 mt-4">
								<span class="flex items-center gap-1 text-sm text-gray-300">
									<i class="ri-calendar-line"></i> Completed
								</span>
								<span class="flex items-center gap-1 text-sm text-gray-300">
									<i class="ri-map-pin-line"></i> France (Remote)
								</span>
								<span class="flex items-center gap-1 text-sm text-gray-300">
									<i class="ri-award-line"></i> Level 6 EQF
								</span>
							</div>
						</div>
						<div class="text-right">
							<div class="inline-flex items-center gap-2 px-3 py-1 bg-green-light/20 text-green-light rounded-full text-sm">
								<i class="ri-verified-badge-fill"></i>
								<span>Verified</span>
							</div>
						</div>
					</div>
				</div>

				<div class="p-6">
					<h4 class="text-lg text-purple mb-4">🎯 Core Competencies Acquired</h4>
					<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div class="flex items-start gap-3">
							<i class="ri-code-s-slash-line text-green-light text-xl"></i>
							<div>
								<h5 class="text-white font-medium">Software Engineering</h5>
								<p class="text-sm text-gray-400">Object-oriented programming, Design patterns, Clean code</p>
							</div>
						</div>
						<div class="flex items-start gap-3">
							<i class="ri-database-2-line text-orange text-xl"></i>
							<div>
								<h5 class="text-white font-medium">Data Structures & Algorithms</h5>
								<p class="text-sm text-gray-400">Complexity analysis, Optimization, Advanced algorithms</p>
							</div>
						</div>
						<div class="flex items-start gap-3">
							<i class="ri-server-line text-blue-dark text-xl"></i>
							<div>
								<h5 class="text-white font-medium">Systems Architecture</h5>
								<p class="text-sm text-gray-400">Operating systems, Computer architecture, Distributed systems</p>
							</div>
						</div>
						<div class="flex items-start gap-3">
							<i class="ri-git-branch-line text-purple text-xl"></i>
							<div>
								<h5 class="text-white font-medium">Development Practices</h5>
								<p class="text-sm text-gray-400">Version control, CI/CD, Agile methodologies, Testing</p>
							</div>
						</div>
					</div>
				</div>
			</div>

			<!-- ALX Certification -->
			<div class="border border-line rounded-lg overflow-hidden hover:border-green-light transition-all duration-300 hover:shadow-xl hover:shadow-green-light/20">
				<div class="bg-gradient-to-r from-green-light/20 to-blue-dark/20 p-6">
					<div class="flex items-start justify-between">
						<div>
							<div class="flex items-center gap-3 mb-3">
								<div class="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
									<span class="text-2xl font-bold text-black">ALX</span>
								</div>
								<div>
									<h3 class="text-xl text-white font-bold">Backend Developer Certification</h3>
									<p class="text-green-light">ALX Africa</p>
								</div>
							</div>
							<div class="flex items-center gap-4 mt-4">
								<span class="flex items-center gap-1 text-sm text-gray-300">
									<i class="ri-calendar-line"></i> Completed
								</span>
								<span class="flex items-center gap-1 text-sm text-gray-300">
									<i class="ri-time-line"></i> Intensive Program
								</span>
								<span class="flex items-center gap-1 text-sm text-gray-300">
									<i class="ri-global-line"></i> Pan-African
								</span>
							</div>
						</div>
						<div class="text-right">
							<div class="inline-flex items-center gap-2 px-3 py-1 bg-green-light/20 text-green-light rounded-full text-sm">
								<i class="ri-verified-badge-fill"></i>
								<span>Verified</span>
							</div>
						</div>
					</div>
				</div>

				<div class="p-6">
					<h4 class="text-lg text-green-light mb-4">🚀 Key Skills Acquired</h4>
					<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div class="flex items-start gap-3">
							<i class="ri-server-line text-orange text-xl"></i>
							<div>
								<h5 class="text-white font-medium">Scalable Backend Systems</h5>
								<p class="text-sm text-gray-400">High-performance server-side applications</p>
							</div>
						</div>
						<div class="flex items-start gap-3">
							<i class="ri-database-2-line text-purple text-xl"></i>
							<div>
								<h5 class="text-white font-medium">Database Optimization</h5>
								<p class="text-sm text-gray-400">Advanced database design and query optimization</p>
							</div>
						</div>
						<div class="flex items-start gap-3">
							<i class="ri-shield-check-line text-blue-dark text-xl"></i>
							<div>
								<h5 class="text-white font-medium">Security Best Practices</h5>
								<p class="text-sm text-gray-400">Industry-standard security implementations</p>
							</div>
						</div>
						<div class="flex items-start gap-3">
							<i class="ri-team-line text-green-light text-xl"></i>
							<div>
								<h5 class="text-white font-medium">Team Collaboration</h5>
								<p class="text-sm text-gray-400">Working with diverse, distributed teams</p>
							</div>
						</div>
					</div>
				</div>
			</div>

			<!-- Professional Achievements -->
			<div class="border border-line rounded-lg p-6">
				<h4 class="text-lg text-orange mb-4">🏆 Professional Recognition</h4>
				<div class="space-y-4">
					<!-- Mandela Washington Fellow -->
					<div class="flex items-start gap-4 p-4 bg-gradient-to-r from-orange/10 to-purple/10 rounded-lg border border-line hover:border-orange transition-colors">
						<div class="w-12 h-12 bg-orange/20 rounded-lg flex items-center justify-center">
							<i class="ri-award-line text-orange text-xl"></i>
						</div>
						<div class="flex-1">
							<h5 class="text-white font-bold">Mandela Washington Fellow 2024</h5>
							<p class="text-sm text-gray-400 mt-1">Prestigious leadership program for young African leaders</p>
							<div class="flex gap-2 mt-2">
								<span class="text-xs px-2 py-1 bg-orange/20 text-orange rounded">Leadership</span>
								<span class="text-xs px-2 py-1 bg-purple/20 text-purple rounded">Innovation</span>
								<span class="text-xs px-2 py-1 bg-green-light/20 text-green-light rounded">Impact</span>
							</div>
						</div>
					</div>

					<!-- Code4Her Project Manager -->
					<div class="flex items-start gap-4 p-4 bg-gradient-to-r from-purple/10 to-green-light/10 rounded-lg border border-line hover:border-purple transition-colors">
						<div class="w-12 h-12 bg-purple/20 rounded-lg flex items-center justify-center">
							<i class="ri-code-s-slash-line text-purple text-xl"></i>
						</div>
						<div class="flex-1">
							<h5 class="text-white font-bold">Code4Her Project Manager</h5>
							<p class="text-sm text-gray-400 mt-1">Leading initiatives to empower women in technology</p>
							<div class="flex gap-2 mt-2">
								<span class="text-xs px-2 py-1 bg-purple/20 text-purple rounded">Mentorship</span>
								<span class="text-xs px-2 py-1 bg-green-light/20 text-green-light rounded">Community</span>
							</div>
						</div>
					</div>

					<!-- Hackathon Winner -->
					<div class="flex items-start gap-4 p-4 bg-gradient-to-r from-green-light/10 to-blue-dark/10 rounded-lg border border-line hover:border-green-light transition-colors">
						<div class="w-12 h-12 bg-green-light/20 rounded-lg flex items-center justify-center">
							<i class="ri-trophy-line text-green-light text-xl"></i>
						</div>
						<div class="flex-1">
							<h5 class="text-white font-bold">Best Prototype - NocodeHackaton BRYDG</h5>
							<p class="text-sm text-gray-400 mt-1">Winner of 2021 No-code Hackathon competition</p>
							<div class="flex gap-2 mt-2">
								<span class="text-xs px-2 py-1 bg-green-light/20 text-green-light rounded">Innovation</span>
								<span class="text-xs px-2 py-1 bg-orange/20 text-orange rounded">2021</span>
							</div>
						</div>
					</div>

					<!-- Innovation Week Winner -->
					<div class="flex items-start gap-4 p-4 bg-gradient-to-r from-blue-dark/10 to-orange/10 rounded-lg border border-line hover:border-blue-dark transition-colors">
						<div class="w-12 h-12 bg-blue-dark/20 rounded-lg flex items-center justify-center">
							<i class="ri-lightbulb-line text-blue-dark text-xl"></i>
						</div>
						<div class="flex-1">
							<h5 class="text-white font-bold">Best Digital Product - Togo Innovation Week</h5>
							<p class="text-sm text-gray-400 mt-1">Recognized for outstanding digital innovation</p>
							<div class="flex gap-2 mt-2">
								<span class="text-xs px-2 py-1 bg-blue-dark/20 text-blue-dark rounded">Product</span>
								<span class="text-xs px-2 py-1 bg-orange/20 text-orange rounded">Excellence</span>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup>
</script>