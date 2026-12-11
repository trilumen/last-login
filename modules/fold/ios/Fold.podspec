Pod::Spec.new do |s|
  s.name           = 'Fold'
  s.version        = '1.0.0'
  s.summary        = 'Where the iPhone Duo is folded, for laying out the halves of the screen.'
  s.description    = 'Reports the fold (division) region of the inner display while the device is partly folded.'
  s.author         = 'TriLumen Systems'
  s.homepage       = 'https://www.trilumen.com'
  s.license        = { :type => 'Proprietary' }
  s.platforms      = { :ios => '15.1' }
  s.source         = { :git => '' }
  s.static_framework = true
  s.dependency 'ExpoModulesCore'
  s.pod_target_xcconfig = { 'DEFINES_MODULE' => 'YES' }
  s.source_files = '**/*.swift'
end
