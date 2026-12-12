def test_health_label():
    from modules.alpha_health import health_label

    assert health_label(True) == "healthy"
    assert health_label(False) == "unhealthy"
