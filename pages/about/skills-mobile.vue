<template>
	<AboutBase title="skills-mobile">
		<div class="w-full flex justify-start items-start p-6">
			<div class="flex flex-col gap-6 w-full">
				<!-- Header Section -->
				<div class="mb-4">
					<h2 class="text-2xl text-purple font-bold mb-2">Mobile Development</h2>
					<p class="text-gray-400">Creating cross-platform mobile experiences reaching thousands of users across iOS and Android</p>
				</div>

				<!-- App Statistics Banner -->
				<div class="bg-gradient-to-r from-purple/10 to-orange/10 border border-line rounded-lg p-4">
					<div class="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
						<div>
							<h4 class="text-3xl font-bold text-purple">9</h4>
							<p class="text-sm text-gray-400">Mobile Apps Built</p>
						</div>
						<div>
							<h4 class="text-3xl font-bold text-green-light">5,000+</h4>
							<p class="text-sm text-gray-400">Active Users</p>
						</div>
						<div>
							<h4 class="text-3xl font-bold text-orange">40%</h4>
							<p class="text-sm text-gray-400">Payment Boost</p>
						</div>
						<div>
							<h4 class="text-3xl font-bold text-blue-dark">2</h4>
							<p class="text-sm text-gray-400">Platforms (iOS/Android)</p>
						</div>
					</div>
				</div>

				<!-- Main Skills Grid -->
				<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
					<!-- Flutter -->
					<div class="border border-line rounded-lg p-4 hover:border-blue-dark transition-all duration-300 hover:shadow-lg hover:shadow-blue-dark/10">
						<div class="flex items-center gap-3 mb-3">
							<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg" 
								alt="Flutter" class="w-8 h-8" />
							<div>
								<h3 class="text-white font-semibold">Flutter</h3>
								<span class="text-xs text-blue-dark">Expert</span>
							</div>
						</div>
						<div class="w-full bg-gray-700 rounded-full h-2 mb-2">
							<div class="bg-blue-dark h-2 rounded-full" style="width: 95%"></div>
						</div>
						<p class="text-sm text-gray-400">4+ years • Primary framework</p>
					</div>

					<!-- Dart -->
					<div class="border border-line rounded-lg p-4 hover:border-purple transition-all duration-300 hover:shadow-lg hover:shadow-purple/10">
						<div class="flex items-center gap-3 mb-3">
							<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg" 
								alt="Dart" class="w-8 h-8" />
							<div>
								<h3 class="text-white font-semibold">Dart</h3>
								<span class="text-xs text-purple">Expert</span>
							</div>
						</div>
						<div class="w-full bg-gray-700 rounded-full h-2 mb-2">
							<div class="bg-purple h-2 rounded-full" style="width: 95%"></div>
						</div>
						<p class="text-sm text-gray-400">4+ years • Flutter development</p>
					</div>

					<!-- React Native -->
					<div class="border border-line rounded-lg p-4 hover:border-green-light transition-all duration-300 hover:shadow-lg hover:shadow-green-light/10">
						<div class="flex items-center gap-3 mb-3">
							<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" 
								alt="React Native" class="w-8 h-8" />
							<div>
								<h3 class="text-white font-semibold">React Native</h3>
								<span class="text-xs text-green-light">Intermediate</span>
							</div>
						</div>
						<div class="w-full bg-gray-700 rounded-full h-2 mb-2">
							<div class="bg-green-light h-2 rounded-full" style="width: 70%"></div>
						</div>
						<p class="text-sm text-gray-400">2+ years • Cross-platform</p>
					</div>

					<!-- iOS -->
					<div class="border border-line rounded-lg p-4 hover:border-gray-400 transition-all duration-300 hover:shadow-lg hover:shadow-gray-400/10">
						<div class="flex items-center gap-3 mb-3">
							<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apple/apple-original.svg" 
								alt="iOS" class="w-8 h-8 invert" />
							<div>
								<h3 class="text-white font-semibold">iOS Development</h3>
								<span class="text-xs text-gray-400">Advanced</span>
							</div>
						</div>
						<div class="w-full bg-gray-700 rounded-full h-2 mb-2">
							<div class="bg-gray-400 h-2 rounded-full" style="width: 85%"></div>
						</div>
						<p class="text-sm text-gray-400">App Store deployment</p>
					</div>

					<!-- Android -->
					<div class="border border-line rounded-lg p-4 hover:border-green-500 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/10">
						<div class="flex items-center gap-3 mb-3">
							<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg" 
								alt="Android" class="w-8 h-8" />
							<div>
								<h3 class="text-white font-semibold">Android Development</h3>
								<span class="text-xs text-green-500">Advanced</span>
							</div>
						</div>
						<div class="w-full bg-gray-700 rounded-full h-2 mb-2">
							<div class="bg-green-500 h-2 rounded-full" style="width: 85%"></div>
						</div>
						<p class="text-sm text-gray-400">Play Store deployment</p>
					</div>

					<!-- Firebase -->
					<div class="border border-line rounded-lg p-4 hover:border-orange transition-all duration-300 hover:shadow-lg hover:shadow-orange/10">
						<div class="flex items-center gap-3 mb-3">
							<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" 
								alt="Firebase" class="w-8 h-8" />
							<div>
								<h3 class="text-white font-semibold">Firebase</h3>
								<span class="text-xs text-orange">Expert</span>
							</div>
						</div>
						<div class="w-full bg-gray-700 rounded-full h-2 mb-2">
							<div class="bg-orange h-2 rounded-full" style="width: 90%"></div>
						</div>
						<p class="text-sm text-gray-400">Auth, DB, Analytics</p>
					</div>
				</div>

				<!-- Mobile App Showcase -->
				<div class="border border-line rounded-lg p-4">
					<h3 class="text-lg text-orange mb-4">📱 Published Applications</h3>
					<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
						<!-- Ufami Group -->
						<div class="flex items-start gap-4 p-3 bg-line/10 rounded-lg hover:bg-line/20 transition-colors">
							<div class="w-12 h-12 bg-gradient-to-br from-purple to-orange rounded-lg flex items-center justify-center">
								<i class="ri-shopping-cart-line text-white text-xl"></i>
							</div>
							<div class="flex-1">
								<h4 class="text-white font-medium">Ufami Group</h4>
								<p class="text-sm text-gray-400 mb-2">E-commerce with staggered payments</p>
								<div class="flex gap-2">
									<span class="text-xs px-2 py-1 bg-green-light/20 text-green-light rounded">5,000+ users</span>
									<span class="text-xs px-2 py-1 bg-orange/20 text-orange rounded">+40% payments</span>
								</div>
								<div class="flex gap-2 mt-2">
									<a href="https://play.google.com/store/apps/details?id=com.ufami.general" target="_blank" 
										class="text-xs text-blue-dark hover:underline">Play Store →</a>
								</div>
							</div>
						</div>

						<!-- Klumer -->
						<div class="flex items-start gap-4 p-3 bg-line/10 rounded-lg hover:bg-line/20 transition-colors">
							<div class="w-12 h-12 bg-gradient-to-br from-green-light to-blue-dark rounded-lg flex items-center justify-center">
								<i class="ri-calendar-event-line text-white text-xl"></i>
							</div>
							<div class="flex-1">
								<h4 class="text-white font-medium">Klumer</h4>
								<p class="text-sm text-gray-400 mb-2">Event social network & ticketing</p>
								<div class="flex gap-2">
									<span class="text-xs px-2 py-1 bg-purple/20 text-purple rounded">Social features</span>
									<span class="text-xs px-2 py-1 bg-blue-dark/20 text-blue-dark rounded">Tickets</span>
								</div>
								<div class="flex gap-2 mt-2">
									<a href="https://play.google.com/store/apps/details?id=com.eodscom.klumer" target="_blank" 
										class="text-xs text-blue-dark hover:underline">Play Store →</a>
								</div>
							</div>
						</div>

						<!-- Awari -->
						<div class="flex items-start gap-4 p-3 bg-line/10 rounded-lg hover:bg-line/20 transition-colors">
							<div class="w-12 h-12 bg-gradient-to-br from-orange to-green-light rounded-lg flex items-center justify-center">
								<i class="ri-map-pin-line text-white text-xl"></i>
							</div>
							<div class="flex-1">
								<h4 class="text-white font-medium">Awari</h4>
								<p class="text-sm text-gray-400 mb-2">Tourism & travel planning for Africa</p>
								<div class="flex gap-2">
									<span class="text-xs px-2 py-1 bg-green-light/20 text-green-light rounded">Travel</span>
									<span class="text-xs px-2 py-1 bg-orange/20 text-orange rounded">Discovery</span>
								</div>
								<div class="flex gap-2 mt-2">
									<a href="https://play.google.com/store/apps/details?id=com.awari.assobrydg" target="_blank" 
										class="text-xs text-blue-dark hover:underline">Play Store →</a>
								</div>
							</div>
						</div>

						<!-- More Apps -->
						<div class="flex items-start gap-4 p-3 bg-line/10 rounded-lg">
							<div class="w-12 h-12 bg-gradient-to-br from-purple to-blue-dark rounded-lg flex items-center justify-center">
								<i class="ri-apps-line text-white text-xl"></i>
							</div>
							<div class="flex-1">
								<h4 class="text-white font-medium">6+ More Apps</h4>
								<p class="text-sm text-gray-400 mb-2">Various industries & use cases</p>
								<div class="flex gap-2">
									<span class="text-xs px-2 py-1 bg-purple/20 text-purple rounded">Finance</span>
									<span class="text-xs px-2 py-1 bg-green-light/20 text-green-light rounded">Social</span>
									<span class="text-xs px-2 py-1 bg-orange/20 text-orange rounded">Utility</span>
								</div>
							</div>
						</div>
					</div>
				</div>

				<!-- Mobile Development Tools -->
				<div class="border-t border-line pt-6">
					<h3 class="text-lg text-purple mb-4">Development & Deployment</h3>
					<div class="flex flex-wrap gap-3">
						<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-purple transition-colors">
							State Management (Riverpod, Provider)
						</span>
						<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-purple transition-colors">
							REST API Integration
						</span>
						<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-purple transition-colors">
							Push Notifications
						</span>
						<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-purple transition-colors">
							In-App Purchases
						</span>
						<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-purple transition-colors">
							App Store Optimization
						</span>
						<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-purple transition-colors">
							CI/CD (Codemagic, Fastlane)
						</span>
						<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-purple transition-colors">
							Analytics Integration
						</span>
						<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-purple transition-colors">
							Offline Support
						</span>
					</div>
				</div>

				<!-- Key Features Implemented -->
				<div class="border-t border-line pt-6">
					<h3 class="text-lg text-green-light mb-4">✨ Key Mobile Features Delivered</h3>
					<div class="grid grid-cols-1 md:grid-cols-2 gap-3">
						<div class="flex items-center gap-3 p-2 bg-line/10 rounded">
							<i class="ri-bank-card-2-line text-orange"></i>
							<span class="text-sm">Staggered payment systems</span>
						</div>
						<div class="flex items-center gap-3 p-2 bg-line/10 rounded">
							<i class="ri-map-2-line text-green-light"></i>
							<span class="text-sm">Real-time GPS tracking</span>
						</div>
						<div class="flex items-center gap-3 p-2 bg-line/10 rounded">
							<i class="ri-notification-3-line text-purple"></i>
							<span class="text-sm">Push notification systems</span>
						</div>
						<div class="flex items-center gap-3 p-2 bg-line/10 rounded">
							<i class="ri-user-3-line text-blue-dark"></i>
							<span class="text-sm">Social authentication</span>
						</div>
						<div class="flex items-center gap-3 p-2 bg-line/10 rounded">
							<i class="ri-qr-code-line text-orange"></i>
							<span class="text-sm">QR code scanning</span>
						</div>
						<div class="flex items-center gap-3 p-2 bg-line/10 rounded">
							<i class="ri-chat-3-line text-green-light"></i>
							<span class="text-sm">In-app messaging</span>
						</div>
					</div>
				</div>
			</div>
		</div>
	</AboutBase>
</template>

<script setup>
</script>