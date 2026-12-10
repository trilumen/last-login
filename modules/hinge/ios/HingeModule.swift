import ExpoModulesCore
import Foundation

/// What JavaScript asks for. The names match the design doc's intent
/// (angle, posture, a split, reserved regions) without calling any
/// unverified system type.
struct HingeReading {
  var available: Bool
  var angleDegrees: Double
  var posture: String
  var split: Bool
  var reservedTop: Double
  var reservedBottom: Double
  var source: String
}

protocol HingeSource {
  func read() -> HingeReading
}

/// The design doc names SwiftUI `ArrangementView` `.split`, `reservedRegions`,
/// `onHingeChange`, and `DeviceHinge`. Those symbols are not referenced here.
/// This environment could not confirm them against a shipping iOS SDK, so the
/// module compiles against this protocol and returns "not a Duo" until a
/// `HingeSource` implementation can call the real API.
struct UnverifiedDuoSource: HingeSource {
  func read() -> HingeReading {
    HingeReading(
      available: false,
      angleDegrees: 180,
      posture: "unknown",
      split: false,
      reservedTop: 0,
      reservedBottom: 0,
      source: "mock"
    )
  }
}

public class HingeModule: Module {
  private let source: HingeSource = UnverifiedDuoSource()

  public func definition() -> ModuleDefinition {
    Name("Hinge")

    Function("getSnapshot") { () -> [String: Any] in
      let reading = self.source.read()
      return [
        "available": reading.available,
        "angleDegrees": reading.angleDegrees,
        "posture": reading.posture,
        "split": reading.split,
        "reservedTop": reading.reservedTop,
        "reservedBottom": reading.reservedBottom,
        "source": reading.source,
      ]
    }
  }
}
