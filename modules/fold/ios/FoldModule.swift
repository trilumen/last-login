// Where the iPhone Duo is folded. iOS 27.1 reports the fold as a "division" reserved region while the device
// is partly folded (and an inactive, zero-width one while it's flat). This view wraps the app and sends the
// fold's frame, in its own coordinates, whenever it changes. Older iOS and other iPhones: always "not folded".
// Ported from trilumen/permitlogic-ai modules/fold/ios/FoldModule.swift (Sully).
import ExpoModulesCore
import UIKit

public class FoldModule: Module {
  public func definition() -> ModuleDefinition {
    Name("Fold")
    View(FoldView.self) {
      Events("onFold")
    }
  }
}

final class FoldView: ExpoView {
  let onFold = EventDispatcher()
  private var last: [String: Double]? = nil
  private var timer: Timer?

  override func didMoveToWindow() {
    super.didMoveToWindow()
    timer?.invalidate()
    timer = nil
    guard window != nil else { return }
    // Folding doesn't always cause a layout pass, so also look a few times a second while on screen.
    timer = Timer.scheduledTimer(withTimeInterval: 0.3, repeats: true) { [weak self] _ in self?.report() }
    report()
  }

  override func layoutSubviews() {
    super.layoutSubviews()
    report()
  }

  deinit { timer?.invalidate() }

  private func report() {
    var p: [String: Double] = ["active": 0]
    if #available(iOS 27.1, *) {
      if let f = reservedRegions(kind: .division).first?.frame, f.width > 0, f.height > 0 {
        p = ["active": 1, "x": Double(f.minX), "y": Double(f.minY), "width": Double(f.width), "height": Double(f.height)]
      }
    }
    if p != last {
      last = p
      onFold(p)
    }
  }
}
