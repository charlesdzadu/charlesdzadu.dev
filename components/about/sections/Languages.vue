<template>
	<div class="w-full flex justify-start items-start p-6">
		<div class="flex flex-col gap-6 w-full">
			<!-- Header Section -->
			<div class="mb-4">
				<h2 class="text-2xl text-green-light font-bold mb-2">Languages</h2>
				<p class="text-gray-400">Multilingual communication skills for global collaboration</p>
			</div>

			<!-- Language Skills Grid -->
			<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
				<!-- French -->
				<div class="border border-line rounded-lg p-6 hover:border-blue-dark transition-all duration-300 hover:shadow-lg hover:shadow-blue-dark/10">
					<div class="flex items-start justify-between mb-4">
						<div class="flex items-center gap-3">
							<div class="w-12 h-12 bg-gradient-to-br from-blue-dark to-red-500 rounded-lg flex items-center justify-center">
								<span class="text-white font-bold">FR</span>
							</div>
							<div>
								<h3 class="text-xl text-white font-bold">French</h3>
								<p class="text-sm text-gray-400">Français</p>
							</div>
						</div>
						<span class="px-3 py-1 bg-green-light/20 text-green-light rounded-full text-sm">Native</span>
					</div>
					<div class="space-y-3">
						<div>
							<div class="flex justify-between mb-1">
								<span class="text-sm">Speaking</span>
								<span class="text-xs text-green-light">Native</span>
							</div>
							<div class="w-full bg-gray-700 rounded-full h-2">
								<div class="bg-gradient-to-r from-green-light to-blue-dark h-2 rounded-full" style="width: 100%"></div>
							</div>
						</div>
						<div>
							<div class="flex justify-between mb-1">
								<span class="text-sm">Writing</span>
								<span class="text-xs text-green-light">Native</span>
							</div>
							<div class="w-full bg-gray-700 rounded-full h-2">
								<div class="bg-gradient-to-r from-green-light to-blue-dark h-2 rounded-full" style="width: 100%"></div>
							</div>
						</div>
						<div>
							<div class="flex justify-between mb-1">
								<span class="text-sm">Reading</span>
								<span class="text-xs text-green-light">Native</span>
							</div>
							<div class="w-full bg-gray-700 rounded-full h-2">
								<div class="bg-gradient-to-r from-green-light to-blue-dark h-2 rounded-full" style="width: 100%"></div>
							</div>
						</div>
					</div>
					<div class="mt-4 p-3 bg-line/10 rounded-lg">
						<p class="text-sm text-gray-400">Mother tongue • Business communication • Technical documentation</p>
					</div>
				</div>

				<!-- English -->
				<div class="border border-line rounded-lg p-6 hover:border-purple transition-all duration-300 hover:shadow-lg hover:shadow-purple/10">
					<div class="flex items-start justify-between mb-4">
						<div class="flex items-center gap-3">
							<div class="w-12 h-12 bg-gradient-to-br from-red-500 to-blue-dark rounded-lg flex items-center justify-center">
								<span class="text-white font-bold">EN</span>
							</div>
							<div>
								<h3 class="text-xl text-white font-bold">English</h3>
								<p class="text-sm text-gray-400">English</p>
							</div>
						</div>
						<span class="px-3 py-1 bg-purple/20 text-purple rounded-full text-sm">Fluent</span>
					</div>
					<div class="space-y-3">
						<div>
							<div class="flex justify-between mb-1">
								<span class="text-sm">Speaking</span>
								<span class="text-xs text-purple">Fluent</span>
							</div>
							<div class="w-full bg-gray-700 rounded-full h-2">
								<div class="bg-gradient-to-r from-purple to-orange h-2 rounded-full" style="width: 90%"></div>
							</div>
						</div>
						<div>
							<div class="flex justify-between mb-1">
								<span class="text-sm">Writing</span>
								<span class="text-xs text-purple">Fluent</span>
							</div>
							<div class="w-full bg-gray-700 rounded-full h-2">
								<div class="bg-gradient-to-r from-purple to-orange h-2 rounded-full" style="width: 92%"></div>
							</div>
						</div>
						<div>
							<div class="flex justify-between mb-1">
								<span class="text-sm">Reading</span>
								<span class="text-xs text-purple">Fluent</span>
							</div>
							<div class="w-full bg-gray-700 rounded-full h-2">
								<div class="bg-gradient-to-r from-purple to-orange h-2 rounded-full" style="width: 95%"></div>
							</div>
						</div>
					</div>
					<div class="mt-4 p-3 bg-line/10 rounded-lg">
						<p class="text-sm text-gray-400">Professional working proficiency • International collaboration • Technical writing</p>
					</div>
				</div>
			</div>

			<!-- Language Usage Context -->
			<div class="border border-line rounded-lg p-6">
				<h3 class="text-lg text-orange mb-4">🌍 International Collaboration</h3>
				<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
					<div class="flex items-start gap-3">
						<i class="ri-team-line text-green-light text-xl"></i>
						<div>
							<h4 class="text-white font-medium">Team Communication</h4>
							<p class="text-sm text-gray-400">Daily interaction with multicultural teams from Africa, Europe, and Asia</p>
						</div>
					</div>
					<div class="flex items-start gap-3">
						<i class="ri-file-text-line text-purple text-xl"></i>
						<div>
							<h4 class="text-white font-medium">Technical Documentation</h4>
							<p class="text-sm text-gray-400">Writing comprehensive docs and guides in both languages</p>
						</div>
					</div>
					<div class="flex items-start gap-3">
						<i class="ri-presentation-line text-orange text-xl"></i>
						<div>
							<h4 class="text-white font-medium">Client Presentations</h4>
							<p class="text-sm text-gray-400">Conducting meetings and demos for international clients</p>
						</div>
					</div>
					<div class="flex items-start gap-3">
						<i class="ri-code-s-slash-line text-blue-dark text-xl"></i>
						<div>
							<h4 class="text-white font-medium">Code & Comments</h4>
							<p class="text-sm text-gray-400">All code documentation and comments in English</p>
						</div>
					</div>
				</div>
			</div>

			<!-- Additional Language Skills -->
			<div class="border-t border-line pt-6">
				<h3 class="text-lg text-purple mb-4">🗣️ Communication Contexts</h3>
				<div class="flex flex-wrap gap-3">
					<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-green-light transition-colors">
						Technical Presentations
					</span>
					<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-green-light transition-colors">
						Code Reviews
					</span>
					<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-green-light transition-colors">
						API Documentation
					</span>
					<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-green-light transition-colors">
						Client Support
					</span>
					<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-green-light transition-colors">
						Team Mentoring
					</span>
					<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-green-light transition-colors">
						Conference Speaking
					</span>
					<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-green-light transition-colors">
						Technical Writing
					</span>
					<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-green-light transition-colors">
						International Collaboration
					</span>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup>
</script>