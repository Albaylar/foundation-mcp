import SwiftUI

/// Foundation TreliaMark. The semi-transparent Trelia mark on a free result: a T tile in brand and the name in the display
/// face, about 15 % of the result's shorter side wide, inset 3 % from its bottom-right corner (on a rounded card, at least
/// clear of the corner). Flat, so the same view can be drawn over the result on screen and rendered into a saved or shared
/// image or every video frame. Its size follows the result, never Dynamic Type.
/// Usage: `result.overlay(alignment: .bottomTrailing) { FTreliaMark(width: side * 0.15).padding(side * 0.03) }`
public struct FTreliaMark: View {
    private let width: CGFloat

    public init(width: CGFloat) {
        self.width = width
    }

    public var body: some View {
        let tile = (width * 0.30).rounded()
        HStack(spacing: max(2, width * 0.05)) {
            Text(verbatim: "T")
                .font(.custom("Anton-Regular", fixedSize: tile * 0.72))
                .foregroundStyle(FoundationTokens.Color.onBrand)
                .frame(width: tile, height: tile)
                .background(FoundationTokens.Color.brand, in: RoundedRectangle(cornerRadius: max(2, tile * 0.22)))
            Text(verbatim: "TRELIA")
                .font(.custom("Anton-Regular", fixedSize: width * 0.235))
                .tracking(width * 0.235 * 0.02)
                .foregroundStyle(FoundationTokens.Color.onMedia)
                .lineLimit(1)
                .fixedSize()
        }
        .opacity(0.86)
        .shadow(color: FoundationTokens.Color.mediaGround.opacity(0.45), radius: 1.5, y: 1)
        .accessibilityHidden(true)
    }
}

#Preview {
    FoundationTokens.Color.mediaGround
        .frame(width: 320, height: 480)
        .overlay(alignment: .bottomTrailing) {
            FTreliaMark(width: 48).padding(10)
        }
}
