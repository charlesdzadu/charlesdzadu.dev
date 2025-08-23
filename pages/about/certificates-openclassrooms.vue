<template>
	<AboutBase title="certificates-openclassrooms">
		<div class="w-full flex justify-start items-start p-6">
			<div class="flex flex-col gap-6 w-full">
				<!-- Header Section -->
				<div class="mb-4">
					<h2 class="text-2xl text-orange font-bold mb-2">OpenClassrooms Certifications</h2>
					<p class="text-gray-400">Recognized European online education platform delivering industry-aligned tech degrees</p>
				</div>

				<!-- Main Certificate Card -->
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

					<!-- Core Competencies -->
					<div class="p-6">
						<h4 class="text-lg text-purple mb-4">🎯 Core Competencies Acquired</h4>
						<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
							<div class="flex items-start gap-3">
								<i class="ri-code-s-slash-line text-green-light text-xl"></i>
								<div>
									<h5 class="text-white font-medium">Software Engineering</h5>
									<p class="text-sm text-gray-400">Object-oriented programming, Design patterns, Clean code principles</p>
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

				<!-- Course Modules -->
				<div class="border border-line rounded-lg p-6">
					<h4 class="text-lg text-green-light mb-4">📚 Key Course Modules</h4>
					<div class="space-y-3">
						<div class="flex items-center justify-between p-3 bg-line/10 rounded-lg hover:bg-line/20 transition-colors">
							<div class="flex items-center gap-3">
								<div class="w-2 h-2 bg-green-light rounded-full"></div>
								<span>Advanced Programming Paradigms</span>
							</div>
							<span class="text-xs text-green-light">Completed</span>
						</div>
						<div class="flex items-center justify-between p-3 bg-line/10 rounded-lg hover:bg-line/20 transition-colors">
							<div class="flex items-center gap-3">
								<div class="w-2 h-2 bg-green-light rounded-full"></div>
								<span>Database Design & Management</span>
							</div>
							<span class="text-xs text-green-light">Completed</span>
						</div>
						<div class="flex items-center justify-between p-3 bg-line/10 rounded-lg hover:bg-line/20 transition-colors">
							<div class="flex items-center gap-3">
								<div class="w-2 h-2 bg-green-light rounded-full"></div>
								<span>Web Application Development</span>
							</div>
							<span class="text-xs text-green-light">Completed</span>
						</div>
						<div class="flex items-center justify-between p-3 bg-line/10 rounded-lg hover:bg-line/20 transition-colors">
							<div class="flex items-center gap-3">
								<div class="w-2 h-2 bg-green-light rounded-full"></div>
								<span>Software Architecture & Design</span>
							</div>
							<span class="text-xs text-green-light">Completed</span>
						</div>
						<div class="flex items-center justify-between p-3 bg-line/10 rounded-lg hover:bg-line/20 transition-colors">
							<div class="flex items-center gap-3">
								<div class="w-2 h-2 bg-green-light rounded-full"></div>
								<span>Network & Security Fundamentals</span>
							</div>
							<span class="text-xs text-green-light">Completed</span>
						</div>
						<div class="flex items-center justify-between p-3 bg-line/10 rounded-lg hover:bg-line/20 transition-colors">
							<div class="flex items-center gap-3">
								<div class="w-2 h-2 bg-green-light rounded-full"></div>
								<span>Project Management & Team Collaboration</span>
							</div>
							<span class="text-xs text-green-light">Completed</span>
						</div>
					</div>
				</div>

				<!-- Skills Matrix -->
				<div class="border border-line rounded-lg p-6">
					<h4 class="text-lg text-orange mb-4">💪 Skills Development Matrix</h4>
					<div class="space-y-4">
						<div>
							<div class="flex justify-between mb-1">
								<span class="text-sm">Problem Solving & Analytical Thinking</span>
								<span class="text-xs text-green-light">Advanced</span>
							</div>
							<div class="w-full bg-gray-700 rounded-full h-2">
								<div class="bg-gradient-to-r from-green-light to-purple h-2 rounded-full" style="width: 95%"></div>
							</div>
						</div>
						<div>
							<div class="flex justify-between mb-1">
								<span class="text-sm">Object-Oriented Programming</span>
								<span class="text-xs text-green-light">Expert</span>
							</div>
							<div class="w-full bg-gray-700 rounded-full h-2">
								<div class="bg-gradient-to-r from-purple to-orange h-2 rounded-full" style="width: 90%"></div>
							</div>
						</div>
						<div>
							<div class="flex justify-between mb-1">
								<span class="text-sm">Software Design Principles</span>
								<span class="text-xs text-green-light">Advanced</span>
							</div>
							<div class="w-full bg-gray-700 rounded-full h-2">
								<div class="bg-gradient-to-r from-orange to-blue-dark h-2 rounded-full" style="width: 85%"></div>
							</div>
						</div>
						<div>
							<div class="flex justify-between mb-1">
								<span class="text-sm">Full-Stack Development</span>
								<span class="text-xs text-green-light">Advanced</span>
							</div>
							<div class="w-full bg-gray-700 rounded-full h-2">
								<div class="bg-gradient-to-r from-blue-dark to-green-light h-2 rounded-full" style="width: 88%"></div>
							</div>
						</div>
					</div>
				</div>

				<!-- Learning Highlights -->
				<div class="border-t border-line pt-6">
					<h4 class="text-lg text-purple mb-4">🌟 Key Learning Outcomes</h4>
					<div class="grid grid-cols-1 md:grid-cols-2 gap-3">
						<div class="flex items-center gap-3 p-2 bg-line/10 rounded">
							<i class="ri-check-double-line text-green-light"></i>
							<span class="text-sm">Developed strong foundation in CS fundamentals</span>
						</div>
						<div class="flex items-center gap-3 p-2 bg-line/10 rounded">
							<i class="ri-check-double-line text-green-light"></i>
							<span class="text-sm">Mastered modern development practices</span>
						</div>
						<div class="flex items-center gap-3 p-2 bg-line/10 rounded">
							<i class="ri-check-double-line text-green-light"></i>
							<span class="text-sm">Built real-world project portfolio</span>
						</div>
						<div class="flex items-center gap-3 p-2 bg-line/10 rounded">
							<i class="ri-check-double-line text-green-light"></i>
							<span class="text-sm">Industry-ready professional skills</span>
						</div>
					</div>
				</div>

				<!-- Verification Link -->
				<div class="mt-6 p-4 bg-line/10 rounded-lg border border-line">
					<div class="flex items-center justify-between">
						<div class="flex items-center gap-3">
							<i class="ri-shield-check-line text-green-light text-xl"></i>
							<div>
								<p class="text-sm text-white">Certificate Verification</p>
								<p class="text-xs text-gray-400">Verify authenticity on OpenClassrooms platform</p>
							</div>
						</div>
						<a href="https://openclassrooms.com" target="_blank" 
							class="px-4 py-2 bg-purple/20 text-purple rounded-lg hover:bg-purple/30 transition-colors text-sm">
							Verify →
						</a>
					</div>
				</div>
			</div>
		</div>
	</AboutBase>
</template>

<script setup>
</script>